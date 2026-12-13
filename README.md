# Wisteria & Whiskers (iOS)

A hidden-cat garden game, packaged for iOS with Capacitor 9.

## Build it (needs a Mac with Xcode and Node 24 or newer)

```sh
npm install
npm run sync   # copies the fonts and web files, and links the Capacitor Swift package
npm run open   # opens Xcode; pick your signing team, then Run
```

Run `npm run sync` again after any change in `www/`.

## Layout

- `www/index.html` - the whole game, including the in-app Privacy screen (opened from the garden album)
- `www/fonts/` - Klee One and Shippori Mincho B1 (Latin subsets, SIL Open Font License)
- `ios/` - the Xcode project
- `npm test` - checks that nothing loads from the network, the fonts are bundled and the Privacy screen is wired up

## Before submitting to the App Store

- Replace the placeholder Capacitor app icon and splash images in `ios/App/App/Assets.xcassets`.
- Change the bundle ID `com.wisteriaandwhiskers.app` if you want your own.
- App Store Connect also asks for a privacy policy web address.
