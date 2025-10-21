// src/components/LoginButton.jsx
export default function LoginButton() {
  const domain = import.meta.env.VITE_COGNITO_DOMAIN;
  const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID;
  const redirectUri = import.meta.env.VITE_COGNITO_REDIRECT_URI;

  const handleLogin = () => {
    const url = `${domain}/login/continue?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=email+openid+phone`
    window.location.href = url;
  };

  return (
    <button
      onClick={handleLogin}
      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
    >
      Sign in with Cognito
    </button>
  );
}
