import LoginButton from "./components/LoginButton";
import Callback from "./pages/Callback";
import { useCognitoAuth } from "./hooks/useCognitoAuth";

export default function App() {
  const { user } = useCognitoAuth();
  const url = new URL(window.location.href);

  // If Cognito redirected here with ?code=XYZ
  if (url.searchParams.get("code")) return <Callback />;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      {user ? (
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-2">Welcome, {user.name}</h1>
          <p>{user.email}</p>
        </div>
      ) : (
        <LoginButton />
      )}
    </div>
  );
}
