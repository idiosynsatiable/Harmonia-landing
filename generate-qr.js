// Generate QR code for Expo Go app preview
// This will be replaced with actual Play Store/App Store links once published

const QRCode = require('qrcode');
const fs = require('fs');

// Expo Go deep link (replace with actual published app URL later)
const expoProjectUrl = 'exp://u.expo.dev/update/YOUR_PROJECT_ID';
const playStoreUrl = 'https://play.google.com/store/apps/details?id=space.manus.harmonia_healing_app';
const appStoreUrl = 'https://apps.apple.com/app/harmonia-sound-healing/idXXXXXXXXX';

// Generate QR codes
async function generateQRCodes() {
  try {
    // Android QR code
    await QRCode.toFile('./qr-android.png', playStoreUrl, {
      width: 300,
      margin: 2,
      color: {
        dark: '#7c3aed',
        light: '#ffffff'
      }
    });
    console.log('✅ Android QR code generated: qr-android.png');

    // iOS QR code
    await QRCode.toFile('./qr-ios.png', appStoreUrl, {
      width: 300,
      margin: 2,
      color: {
        dark: '#7c3aed',
        light: '#ffffff'
      }
    });
    console.log('✅ iOS QR code generated: qr-ios.png');

    // Expo Go preview QR code (for testing)
    await QRCode.toFile('./qr-expo-preview.png', expoProjectUrl, {
      width: 300,
      margin: 2,
      color: {
        dark: '#7c3aed',
        light: '#ffffff'
      }
    });
    console.log('✅ Expo preview QR code generated: qr-expo-preview.png');

  } catch (err) {
    console.error('Error generating QR codes:', err);
  }
}

generateQRCodes();
