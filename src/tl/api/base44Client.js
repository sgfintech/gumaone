import { createClient } from '@base44/sdk';
import { appParams } from '@/tl/lib/app-params';

const { appId, token, functionsVersion, appBaseUrl } = appParams;

//Create a client with authentication required
// Create a client only when the app identity is configured. Without an app ID the
// public marketing pages still render, and the SDK must not call an undefined app.
export const base44 = appId
  ? createClient({
      appId,
      token,
      functionsVersion,
      serverUrl: '',
      requiresAuth: false,
      appBaseUrl
    })
  : null;
