import React, { useState, useRef } from 'react';
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  FlatList,
  Animated,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';
import {
  SPLASH_COLORS,
  ILLUSTRATION_ASPECT,
  splashStyles,
  illustrationStyle,
} from '../../src/theme/splashLayout';
import { setOnboarded } from '../../src/redux/slices/appSlice';
import { setOnboardedFlag } from '../../src/services/authService';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    image: require('../../assets/splash/Group 1.png'),
    aspectRatio: ILLUSTRATION_ASPECT.group1,
    title: 'Join our awesome community',
    subtitle: 'Welcome to Cura – your personal health companion!',
  },
  {
    id: '2',
    image: require('../../assets/splash/Group 2.png'),
    aspectRatio: ILLUSTRATION_ASPECT.group2,
    title: 'Track Your Vitals',
    subtitle:
      'Easily track medications, book doctor appointments, and monitor vitals in one place.',
  },
  {
    id: '3',
    image: require('../../assets/splash/Group 3.png'),
    aspectRatio: ILLUSTRATION_ASPECT.group3,
    title: 'Get Started Today',
    subtitle: "Your health journey begins now. Let's get you signed up!",
  },
];

type SlideItem = (typeof SLIDES)[number];

export default function OnboardingScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const flatListRef = useRef<FlatList<SlideItem>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const finishOnboarding = async () => {
    dispatch(setOnboarded(true));
    await setOnboardedFlag(true);
    router.replace('/(auth)/login');
  };

  const updateCurrentSlideIndex = (e: {
    nativeEvent: { contentOffset: { x: number } };
  }) => {
    const contentOffsetX = e.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffsetX / width);
    setCurrentSlideIndex(currentIndex);
  };

  const goNextSlide = () => {
    const nextSlideIndex = currentSlideIndex + 1;
    if (nextSlideIndex < SLIDES.length) {
      flatListRef.current?.scrollToIndex({
        index: nextSlideIndex,
        animated: true,
      });
    } else {
      finishOnboarding();
    }
  };

  const Slide = ({ item }: { item: SlideItem }) => (
    <View style={styles.slide}>
      <View style={splashStyles.illustrationArea}>
        <Image
          source={item.image}
          style={illustrationStyle(item.aspectRatio)}
          resizeMode="contain"
        />
      </View>
      <View style={styles.slideText}>
        <Text style={splashStyles.title}>{item.title}</Text>
        <Text style={splashStyles.subtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={splashStyles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={SPLASH_COLORS.white} />

      <View style={splashStyles.header}>
        <Image
          source={require('../../assets/images/Component 1.png')}
          style={splashStyles.logoImage}
          resizeMode="contain"
        />
      </View>

      <FlatList
        ref={flatListRef}
        style={styles.list}
        data={SLIDES}
        renderItem={({ item }) => <Slide item={item} />}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={updateCurrentSlideIndex}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        bounces={false}
      />

      <View style={splashStyles.bottomSection}>
        <View style={splashStyles.paginationContainer}>
          <View style={styles.dotsWrapper}>
            {SLIDES.map((_, index) => (
              <View key={index} style={splashStyles.dot} />
            ))}
            <Animated.View
              style={[
                styles.dotActive,
                {
                  transform: [
                    {
                      translateX: scrollX.interpolate({
                        inputRange: [
                          0,
                          width / 2,
                          width,
                          width * 1.5,
                          width * 2,
                        ],
                        outputRange: [0, 3, 16, 19, 32],
                        extrapolate: 'clamp',
                      }),
                    },
                  ],
                  width: scrollX.interpolate({
                    inputRange: [
                      0,
                      width / 2,
                      width,
                      width * 1.5,
                      width * 2,
                    ],
                    outputRange: [20, 30, 20, 30, 20],
                    extrapolate: 'clamp',
                  }),
                },
              ]}
            />
          </View>
        </View>

        <TouchableOpacity
          style={splashStyles.button}
          activeOpacity={0.8}
          onPress={goNextSlide}
        >
          <Text style={splashStyles.buttonText}>
            {currentSlideIndex === SLIDES.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  list: { flex: 1 },
  slide: { width, flex: 1 },
  slideText: {
    paddingHorizontal: 32,
    paddingBottom: 8,
    alignItems: 'center',
  },
  dotsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    height: 10,
  },
  dotActive: {
    position: 'absolute',
    left: -2,
    height: 10,
    borderRadius: 5,
    backgroundColor: SPLASH_COLORS.primary,
  },
});
