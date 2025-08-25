import React, { Component } from "react";
import "../stype/Bai02.css";

class LoginStatus extends Component<{}, { isLoggedIn: boolean }> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isLoggedIn: false
    };
  }

  toggleLogin = () => {
    this.setState((prevState) => ({ isLoggedIn: !prevState.isLoggedIn }));
  };

  render() {
    const { isLoggedIn } = this.state;

    return (
      <div className="login-container">
        {isLoggedIn ? (
          <>
            <p>
              <span className="icon">✅</span> <b>Xin chào, User!</b>
            </p>
            <button onClick={this.toggleLogin} className="login-btn logout">
              Đăng xuất
            </button>
          </>
        ) : (
          <>
            <p>
              <span className="icon">🔒</span> <b>Vui lòng đăng nhập để tiếp tục.</b>
            </p>
            <button onClick={this.toggleLogin} className="login-btn">
              Đăng nhập
            </button>
          </>
        )}
      </div>
    );
  }
}

export default LoginStatus;
