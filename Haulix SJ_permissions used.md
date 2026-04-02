# Haulix SJ - Permissions Used

## Summary
Haulix SJ does not request dangerous runtime permissions from users.

## Android permissions configuration
The app explicitly blocks sensitive Android permissions including:
- Camera
- Microphone
- Fine and coarse location
- External/media read and write permissions

## Practical outcome for users
- No runtime prompts for camera, microphone, location, or media access
- App data entry and PDF generation are handled without requesting those permissions

## Network and system behavior
As a standard mobile app, internet/network access may exist as a normal platform capability for app operation and package dependencies, but Haulix SJ does not use it for user analytics tracking or cloud data collection.

## If permissions change in future
If new features require additional access (for example camera capture, live location, or cloud sync), update:
1. App manifest/config
2. Play Console Data Safety declaration
3. Privacy Policy
