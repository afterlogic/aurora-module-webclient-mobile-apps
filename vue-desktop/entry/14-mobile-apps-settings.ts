import type { DesktopModule } from '@/commons/desktopModules'
import { registerMobileAppsSettingsTabs } from '@/features/mobile-apps/registerSettingsTabs'

export default {
  settingsTabs: { order: 120, register: registerMobileAppsSettingsTabs },
} satisfies DesktopModule
