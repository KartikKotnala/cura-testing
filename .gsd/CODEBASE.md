# Codebase Map

Generated: 2026-06-08T11:04:37Z | Files: 115 | Described: 0/115
<!-- gsd:codebase-meta {"generatedAt":"2026-06-08T11:04:37Z","fingerprint":"2a77fd13deb5b504f0717f04acaeb9721c36049f","fileCount":115,"truncated":false} -->

### AI-Mobile-App/
- `AI-Mobile-App/.gitignore`
- `AI-Mobile-App/docker-compose.yml`
- `AI-Mobile-App/README.md`

### AI-Mobile-App/backend/
- `AI-Mobile-App/backend/.env.example`
- `AI-Mobile-App/backend/Dockerfile`
- `AI-Mobile-App/backend/package-lock.json`
- `AI-Mobile-App/backend/package.json`

### AI-Mobile-App/backend/src/
- `AI-Mobile-App/backend/src/app.js`
- `AI-Mobile-App/backend/src/index.js`
- `AI-Mobile-App/backend/src/server.js`

### AI-Mobile-App/backend/src/config/
- `AI-Mobile-App/backend/src/config/database.js`
- `AI-Mobile-App/backend/src/config/env.js`

### AI-Mobile-App/backend/src/constants/
- `AI-Mobile-App/backend/src/constants/httpStatus.js`

### AI-Mobile-App/backend/src/contracts/
- `AI-Mobile-App/backend/src/contracts/ai.contract.js`
- `AI-Mobile-App/backend/src/contracts/auth.contract.js`
- `AI-Mobile-App/backend/src/contracts/index.js`

### AI-Mobile-App/backend/src/controllers/
- `AI-Mobile-App/backend/src/controllers/aiController.js`
- `AI-Mobile-App/backend/src/controllers/authController.js`
- `AI-Mobile-App/backend/src/controllers/userController.js`

### AI-Mobile-App/backend/src/middleware/
- `AI-Mobile-App/backend/src/middleware/authMiddleware.js`
- `AI-Mobile-App/backend/src/middleware/errorHandler.js`
- `AI-Mobile-App/backend/src/middleware/notFound.js`
- `AI-Mobile-App/backend/src/middleware/rateLimit.js`
- `AI-Mobile-App/backend/src/middleware/requestId.js`
- `AI-Mobile-App/backend/src/middleware/requestLogger.js`
- `AI-Mobile-App/backend/src/middleware/validate.js`

### AI-Mobile-App/backend/src/models/
- `AI-Mobile-App/backend/src/models/User.js`

### AI-Mobile-App/backend/src/routes/
- `AI-Mobile-App/backend/src/routes/ai.js`
- `AI-Mobile-App/backend/src/routes/auth.js`
- `AI-Mobile-App/backend/src/routes/health.js`
- `AI-Mobile-App/backend/src/routes/index.js`
- `AI-Mobile-App/backend/src/routes/users.js`

### AI-Mobile-App/backend/src/services/
- `AI-Mobile-App/backend/src/services/ai.service.js`
- `AI-Mobile-App/backend/src/services/auth.service.js`
- `AI-Mobile-App/backend/src/services/mlClient.js`
- `AI-Mobile-App/backend/src/services/token.service.js`

### AI-Mobile-App/backend/src/utils/
- `AI-Mobile-App/backend/src/utils/AppError.js`
- `AI-Mobile-App/backend/src/utils/jwt.js`
- `AI-Mobile-App/backend/src/utils/logger.js`
- `AI-Mobile-App/backend/src/utils/normalize.js`
- `AI-Mobile-App/backend/src/utils/password.js`

### AI-Mobile-App/backend/src/validators/
- `AI-Mobile-App/backend/src/validators/aiSchemas.js`
- `AI-Mobile-App/backend/src/validators/authSchemas.js`

### AI-Mobile-App/docs/
- `AI-Mobile-App/docs/api.md`
- `AI-Mobile-App/docs/architecture.md`
- `AI-Mobile-App/docs/backend-architecture.md`
- `AI-Mobile-App/docs/design-system.md`
- `AI-Mobile-App/docs/phases-status.md`

### AI-Mobile-App/docs/adr/
- `AI-Mobile-App/docs/adr/001-api-gateway-policy.md`
- `AI-Mobile-App/docs/adr/002-design-system-and-theme.md`
- `AI-Mobile-App/docs/adr/003-database-strategy.md`
- `AI-Mobile-App/docs/adr/004-backend-auth-skeleton.md`
- `AI-Mobile-App/docs/adr/README.md`

### AI-Mobile-App/ml-service/
- `AI-Mobile-App/ml-service/.env.example`
- `AI-Mobile-App/ml-service/app.py`
- `AI-Mobile-App/ml-service/Dockerfile`
- `AI-Mobile-App/ml-service/requirements.txt`

### AI-Mobile-App/ml-service/inference/
- `AI-Mobile-App/ml-service/inference/__init__.py`
- `AI-Mobile-App/ml-service/inference/engine.py`

### AI-Mobile-App/ml-service/models/
- `AI-Mobile-App/ml-service/models/.gitkeep`

### AI-Mobile-App/ml-service/preprocessing/
- `AI-Mobile-App/ml-service/preprocessing/__init__.py`
- `AI-Mobile-App/ml-service/preprocessing/pipeline.py`

### AI-Mobile-App/ml-service/routes/
- `AI-Mobile-App/ml-service/routes/__init__.py`
- `AI-Mobile-App/ml-service/routes/inference.py`

### AI-Mobile-App/mobile-app/
- `AI-Mobile-App/mobile-app/.env.example`
- `AI-Mobile-App/mobile-app/app.json`
- `AI-Mobile-App/mobile-app/package-lock.json`
- `AI-Mobile-App/mobile-app/package.json`
- `AI-Mobile-App/mobile-app/tsconfig.json`

### AI-Mobile-App/mobile-app/app/
- `AI-Mobile-App/mobile-app/app/_layout.tsx`
- `AI-Mobile-App/mobile-app/app/index.tsx`

### AI-Mobile-App/mobile-app/app/(app)/
- `AI-Mobile-App/mobile-app/app/(app)/_layout.tsx`
- `AI-Mobile-App/mobile-app/app/(app)/index.tsx`

### AI-Mobile-App/mobile-app/app/(auth)/
- `AI-Mobile-App/mobile-app/app/(auth)/_layout.tsx`
- `AI-Mobile-App/mobile-app/app/(auth)/login.tsx`
- `AI-Mobile-App/mobile-app/app/(auth)/signup.tsx`

### AI-Mobile-App/mobile-app/app/Splash/
- `AI-Mobile-App/mobile-app/app/Splash/_layout.tsx`
- `AI-Mobile-App/mobile-app/app/Splash/index.tsx`
- `AI-Mobile-App/mobile-app/app/Splash/Splash1.tsx`
- `AI-Mobile-App/mobile-app/app/Splash/Splash2.tsx`
- `AI-Mobile-App/mobile-app/app/Splash/Splash3.tsx`

### AI-Mobile-App/mobile-app/assets/
- `AI-Mobile-App/mobile-app/assets/.gitkeep`

### AI-Mobile-App/mobile-app/src/animations/
- `AI-Mobile-App/mobile-app/src/animations/.gitkeep`

### AI-Mobile-App/mobile-app/src/components/ui/
- `AI-Mobile-App/mobile-app/src/components/ui/Button.tsx`
- `AI-Mobile-App/mobile-app/src/components/ui/FormSection.tsx`
- `AI-Mobile-App/mobile-app/src/components/ui/GlassCard.tsx`
- `AI-Mobile-App/mobile-app/src/components/ui/index.ts`
- `AI-Mobile-App/mobile-app/src/components/ui/Input.tsx`
- `AI-Mobile-App/mobile-app/src/components/ui/Logo.tsx`
- `AI-Mobile-App/mobile-app/src/components/ui/RoleToggle.tsx`
- `AI-Mobile-App/mobile-app/src/components/ui/Screen.tsx`
- `AI-Mobile-App/mobile-app/src/components/ui/Text.tsx`

### AI-Mobile-App/mobile-app/src/constants/
- `AI-Mobile-App/mobile-app/src/constants/api.ts`
- `AI-Mobile-App/mobile-app/src/constants/storage.ts`

### AI-Mobile-App/mobile-app/src/context/
- `AI-Mobile-App/mobile-app/src/context/AuthContext.tsx`

### AI-Mobile-App/mobile-app/src/hooks/
- `AI-Mobile-App/mobile-app/src/hooks/useAI.ts`

### AI-Mobile-App/mobile-app/src/navigation/
- `AI-Mobile-App/mobile-app/src/navigation/types.ts`

### AI-Mobile-App/mobile-app/src/redux/
- `AI-Mobile-App/mobile-app/src/redux/store.ts`

### AI-Mobile-App/mobile-app/src/redux/slices/
- `AI-Mobile-App/mobile-app/src/redux/slices/appSlice.ts`

### AI-Mobile-App/mobile-app/src/services/
- `AI-Mobile-App/mobile-app/src/services/aiService.ts`
- `AI-Mobile-App/mobile-app/src/services/authService.ts`

### AI-Mobile-App/mobile-app/src/theme/
- `AI-Mobile-App/mobile-app/src/theme/index.ts`
- `AI-Mobile-App/mobile-app/src/theme/splashLayout.ts`
- `AI-Mobile-App/mobile-app/src/theme/tokens.ts`

### AI-Mobile-App/mobile-app/src/theme/tokens/
- `AI-Mobile-App/mobile-app/src/theme/tokens/colors.ts`
- `AI-Mobile-App/mobile-app/src/theme/tokens/index.ts`
- `AI-Mobile-App/mobile-app/src/theme/tokens/layout.ts`
- `AI-Mobile-App/mobile-app/src/theme/tokens/motion.ts`
- `AI-Mobile-App/mobile-app/src/theme/tokens/radius.ts`
- `AI-Mobile-App/mobile-app/src/theme/tokens/shadows.ts`
- `AI-Mobile-App/mobile-app/src/theme/tokens/spacing.ts`
- `AI-Mobile-App/mobile-app/src/theme/tokens/typography.ts`

### AI-Mobile-App/mobile-app/src/types/
- `AI-Mobile-App/mobile-app/src/types/index.ts`

### AI-Mobile-App/mobile-app/src/utils/
- `AI-Mobile-App/mobile-app/src/utils/apiClient.ts`
- `AI-Mobile-App/mobile-app/src/utils/normalize.ts`
