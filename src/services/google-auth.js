/**
 * Google OAuth2 helper using Google Identity Services (GSI) library
 * This loads the Google GSI script and provides a method to trigger
 * the one-tap or popup OAuth2 consent flow.
 */

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

export function loadGoogleScript() {
  return new Promise((resolve) => {
    if (window.google) {
      resolve()
      return
    }
    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.onload = resolve
    document.head.appendChild(script)
  })
}

/**
 * Opens the Google OAuth2 popup and returns the ID token string.
 * Uses the newer Google Identity Services (GIS) flow.
 */
export function signInWithGoogle() {
  return new Promise(async (resolve, reject) => {
    if (!GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID === 'your_google_client_id_here') {
      reject(new Error('Google Client ID is not configured. Please set VITE_GOOGLE_CLIENT_ID in your .env.local file.'))
      return
    }

    await loadGoogleScript()

    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (response) => {
        if (response.credential) {
          resolve(response.credential) // This is the ID token
        } else {
          reject(new Error('No credential received from Google'))
        }
      },
      cancel_on_tap_outside: true,
    })

    // Trigger the one-tap flow OR a popup
    try {
      window.google.accounts.id.prompt((notification) => {
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          // Fall back to full OAuth popup if one-tap is blocked
          const client = window.google.accounts.oauth2.initTokenClient({
            client_id: GOOGLE_CLIENT_ID,
            scope: 'email profile openid',
            callback: (tokenResponse) => {
              if (tokenResponse.error) {
                reject(new Error(tokenResponse.error))
              } else {
                // We still need the ID token. Reignite the id flow.
                window.google.accounts.id.prompt()
              }
            }
          })
          client.requestAccessToken()
        }
      })
    } catch (e) {
      reject(e)
    }
  })
}
