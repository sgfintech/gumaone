# Trigger signup from code

Signup lives at `/signup` and is owned by `src/pages/Register.jsx`.

Use `src/lib/signup.js` instead of hard-coding the URL.

## Imperative, outside React

```js
import { openSignup } from "@/lib/signup";

openSignup({ source: "pricing" });
```

This runs a normal navigation, so Base44 auth and the signup query parameters behave exactly like a CTA click.

## React component

```jsx
import { useSignup } from "@/lib/signup";

export default function MyCta() {
  const startSignup = useSignup();
  return (
    <button onClick={() => startSignup({ source: "home-hero" })}>
      Start free
    </button>
  );
}
```

## Build a URL only

```js
import { signupUrl } from "@/lib/signup";

const href = signupUrl({ source: "footer", plan: "growth" });
// /signup?entry=guma-os&source=footer&plan=growth
```

Keep `entry=guma-os` on acquisition links so the source stays attributable. The signup form itself still requires email, password and the email OTP.
