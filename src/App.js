import React, { useState, useEffect } from "react";
import "./App.css";
import { auth } from "./firebase/init";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

function App() {
  const [user, setUser] = React.useState({});
  // const [user, setUser] = React.useState({});
  // const [loading, setLoading] = React.useState(true);

  // React.useEffect(() => {
  //   onAuthStateChanged(auth, (user) => {
  //     setLoading(false);
  //     console.log(user);
  //     if (user) {
  //       setUser(user);
  //     }
  //   });
  // }, []);

  function register() {
    console.log("register");
    createUserWithEmailAndPassword(auth, "frontend@email.com", "simply123")
      .then((user) => {
        console.log(user);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  function login() {
    signInWithEmailAndPassword(auth, "frontend@email.com", "simply123")
      .then(({ user }) => {
        console.log(user);
        setUser(user);
      })
      .catch((error) => {
        console.log(error);
      });

    // signInWithEmailAndPassword(auth, "email@email.com", "test123")
    //   .then(({ user }) => {
    //     console.log(user);
    //     setUser(user);
    //   })
    //   .catch((error) => {
    //     console.log(error.message);
    //   });
  }

  function logout() {
    signOut(auth);
    setUser({});
  }

  return (
    <nav className="dashboard__nav">
      <div className="dashboard__nav--content"></div>
      <div className="flex__align--center">
        <figure className="logo">
          <a href="" className="">
            <img
              src="/_nuxt/img/Frontend Simplified Logo.853fbda.png"
              alt=""
              className="logo__img"
            ></img>
          </a>
        </figure>
      </div>
      <div className="nav__links">
        {/* <span onClick={login} className="nav__link--home">
          Login
        </span>
        <button onClick={register} className="btn btn--primary nav__btn">
          Register
        </button> */}
        <div className="el-popover">
          <span onClick={login} className="nav__link--home">
            Login
          </span>
          <button onClick={register} className="btn btn--primary nav__btn">
            Register
          </button>
          <button onClick={logout} className="nav__icon">
            <span>D</span>
          </button>
          {/* // !!!! USE TERNARY OPERATOR !!!!
          // 1. if user is logged in show the circle icon
          // 2. if user isn't logged in then only show the login & register button
          // syntax is wrong for ternary operator so just fix it  */}
        </div>
      </div>
    </nav>
    // <div className="App">
    //   <button onClick={register}>Register</button>
    //   <button onClick={login}>Login</button>
    //   <button onClick={logout}>Logout</button>
    //   {loading ?  'loading...' : user.email}
    // </div>
  );
}
export default App;
