// Replace LOCAL_IP with your Mac's LAN IP (ipconfig getifaddr en0)
// Android emulator uses 10.0.2.2 for host machine, physical device needs LAN IP
const LOCAL_IP = '192.168.1.7'

export const API_BASE_URL =
  typeof __DEV__ !== 'undefined' && __DEV__
    ? `http://${LOCAL_IP}:8080`
    : 'https://api.pawbuddy.app'

export const WS_URL =
  typeof __DEV__ !== 'undefined' && __DEV__
    ? `ws://${LOCAL_IP}:8080/ws`
    : 'wss://api.pawbuddy.app/ws'

export const MOCK_OTP = '1234' // dev only — never ship to prod
