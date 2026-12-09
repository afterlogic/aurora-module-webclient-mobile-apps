<script setup lang="ts">
import { t } from '@/commons/i18n/i18n'
import { getAppPath } from '@/commons/utils/appPath'
import { getStaticAssetUrl } from '@/commons/utils/staticAssetUrl'

import { parseMobileAppsSettingsFromBootstrap } from '../utils/parseMobileAppsSettings'

const settings = parseMobileAppsSettingsFromBootstrap()
const appPath = getAppPath()

const staticImageBase = getStaticAssetUrl('static/styles/images/modules/FilesWebclient')
</script>

<template>
  <div class="panel_top">
    <h2 class="settings_heading">
      {{ t('MOBILEAPPSWEBCLIENT/HEADING_SETTINGS_TAB') }}
    </h2>
  </div>

  <div class="panel_center">
    <div class="fields">
      <div v-if="settings.showMailSection" class="fieldset">
        <h2>{{ settings.mailSectionName }}</h2>
        <div
          v-if="settings.showMailServerUrlApp"
          class="hint"
        >
          {{ t('MOBILEAPPSWEBCLIENT/SERVICES_FILES_ALL_APPSYNC_HINT_SPECIFY') }}
        </div>
        <div v-if="settings.showMailServerUrlApp" class="fieldgroup">
          <div class="row">
            <span class="label">
              {{ t('MOBILEAPPSWEBCLIENT/SERVICES_FILES_APPSYNC_SERVER') }}
            </span>
            <span class="value">{{ appPath }}</span>
          </div>
        </div>
        <div class="hint">
          {{ t('MOBILEAPPSWEBCLIENT/SERVICES_FILES_APPSYNC_HINT_CREDENTIALS') }}
        </div>
        <a v-show="settings.showMailIosApp" :href="settings.mailIosAppLink" target="_blank" rel="noopener noreferrer">
          <img
            :src="`${staticImageBase}/appstore.png`"
            style="width: 197px"
            alt=""
          />
        </a>{{ ' ' }}<a
          v-show="settings.showMailAndroidApp"
          :href="settings.mailAndroidAppLink"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            :src="`${staticImageBase}/playmarket.png`"
            style="width: 197px"
            alt=""
          />
        </a>
      </div>

      <div v-if="settings.showFilesSection" class="fieldset">
        <h2>{{ settings.filesSectionName }}</h2>
        <div
          v-if="settings.showFilesServerUrlApp"
          class="hint"
        >
          {{ t('MOBILEAPPSWEBCLIENT/SERVICES_FILES_ALL_APPSYNC_HINT_SPECIFY') }}
        </div>
        <div v-if="settings.showFilesServerUrlApp" class="fieldgroup">
          <div class="row">
            <span class="label">
              {{ t('MOBILEAPPSWEBCLIENT/SERVICES_FILES_APPSYNC_SERVER') }}
            </span>
            <span class="value">{{ appPath }}</span>
          </div>
        </div>
        <div class="hint">
          {{ t('MOBILEAPPSWEBCLIENT/SERVICES_FILES_APPSYNC_HINT_CREDENTIALS') }}
        </div>
        <a
          v-show="settings.showFilesWinApp"
          :href="settings.filesWinAppLink"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            :src="`${staticImageBase}/desktop-client.png`"
            style="width: 197px"
            alt=""
          />
        </a>{{ ' ' }}<a
          v-show="settings.showFilesIosApp"
          :href="settings.filesIosAppLink"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            :src="`${staticImageBase}/appstore.png`"
            style="width: 197px"
            alt=""
          />
        </a>{{ ' ' }}<a
          v-show="settings.showFilesAndroidApp"
          :href="settings.filesAndroidAppLink"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            :src="`${staticImageBase}/playmarket.png`"
            style="width: 197px"
            alt=""
          />
        </a>
      </div>

      <div
        v-if="!settings.showMailSection && !settings.showFilesSection"
        class="fieldset"
      >
        {{ t('MOBILEAPPSWEBCLIENT/INFO_NO_APPS') }}
      </div>
    </div>
  </div>
</template>
