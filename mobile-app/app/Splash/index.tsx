import React, { useState, useRef } from 'react';
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  FlatList,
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
      flatListRef.current?.scrollToIndex({ index: nextSlideIndex, animated: true });
      setCurrentSlideIndex(nextSlideIndex);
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

      {/* ── CURA wordmark ── */}
      <CuraWordmark />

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
        scrollEventThrottle={16}
        bounces={false}
      />

      <View style={styles.bottomSection}>
        {/* Dots — simple, tiny, index-based */}
        <View style={styles.dotsRow}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={i === currentSlideIndex ? styles.dotActive : styles.dot}
            />
          ))}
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

/** Clean CURA wordmark with a small cyan line accent underneath */
function CuraWordmark() {
  return (
    <View style={styles.wordmarkWrap}>
      <View style={styles.wordmarkRow}>
        <View style={styles.wordmarkDot} />
        <Text style={styles.wordmark}>CURA</Text>
      </View>
      <View style={styles.wordmarkLine} />
    </View>
  );
}

const DOT_SIZE = 5;
const DOT_ACTIVE_W = 16;

const styles = StyleSheet.create({
  /* Wordmark */
  wordmarkWrap: {
    alignItems: 'center',
    paddingTop: 14,
    paddingBottom: 8,
    gap: 3,
  },
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  wordmarkDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: SPLASH_COLORS.primary,
  },
  wordmark: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 6,
    color: SPLASH_COLORS.primary,
  },
  wordmarkLine: {
    width: 32,
    height: 2,
    borderRadius: 1,
    backgroundColor: SPLASH_COLORS.primary,
    opacity: 0.5,
  },

  /* Slide */
  list: { flex: 1 },
  slide: { width, flex: 1 },
  slideText: {
    paddingHorizontal: 28,
    paddingTop: 8,
    paddingBottom: 4,
    alignItems: 'center',
    gap: 10,
  },

  /* Bottom */
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: 36,
    paddingTop: 16,
    gap: 20,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: SPLASH_COLORS.grey,
  },
  dotActive: {
    width: DOT_ACTIVE_W,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: SPLASH_COLORS.primary,
  },
});
