//src/pages/loginPage.jsx
import { auth } from "../firebase/config"
import { signInWithEmailAndPassword } from "firebase/auth"

function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900">
      <div className="card w-96 bg-base-100 shadow-xl ">
        <div className="card-body">
          <h2 className="card-title">Login</h2>

          <input
            type="email"
            placeholder="Email"
            className="input input-bordered w-full"
          />

          <input
            type="password"
            placeholder="Password"
            className="input input-bordered w-full"
          />

          <button className="btn btn-primary mt-4">
            Ingresar gaa
          </button>
        </div>
      </div>
    </div>
  )
}

export default LoginPage