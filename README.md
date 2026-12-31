# Boules
[![CircleCI](https://dl.circleci.com/status-badge/img/circleci/R8kExuakMew7TJQFHgbjCy/ERMyWZU3dd4zFrMCTTmz7M/tree/main.svg?style=svg)](https://dl.circleci.com/status-badge/redirect/circleci/R8kExuakMew7TJQFHgbjCy/ERMyWZU3dd4zFrMCTTmz7M/tree/main)

## Getting started
* Prerequisites: `Node.js` 22.22.1 or later and `yarn`
* `yarn install`

### Starting React App in devserver
* `yarn workspace react-app start`

### Starting Electron app
* `yarn workspace electron-app start`
* After a React production build, `yarn workspace electron-app test:smoke` verifies the renderer, settings dialog, and language switching in a hidden Electron window with an isolated temporary profile.

### Building React App for Production
* `yarn workspace react-app build` or `yarn workspace react-app build:pl` for Polish version

### Packaging Electron App
* `yarn workspace react-app build`
* `yarn workspace electron-app build`
* `yarn workspace electron-app package`

### Building distributable Electron App
* `yarn workspace react-app build`
* `yarn workspace electron-app build`
* `yarn workspace electron-app dist`

or, to build a Polish version:
* `yarn workspace react-app build:pl`
* `yarn workspace electron-app build`
* `yarn workspace electron-app dist:pl`
