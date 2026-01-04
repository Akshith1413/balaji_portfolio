import React from "react";
import "./LoaderLogo.css";

class LogoLoader extends React.Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="loader-container">
        <svg
          className="logo_hexagon"
          width="300"
          height="300"
          viewBox="0 0 440 305"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            className="myHexagon"
            d="M293.545 167.405L229.5 204.381C227.025 205.81 223.975 205.81 221.5 204.381L157.455 167.405C154.98 165.976 153.455 163.335 153.455 160.476L153.455 86.5234C153.455 83.6653 154.98 81.0243 157.455 79.5952L221.5 42.6187C223.975 41.1896 227.025 41.1897 229.5 42.6187L293.545 79.5952C296.02 81.0243 297.545 83.6653 297.545 86.5234L297.545 160.476C297.545 163.335 296.02 165.976 293.545 167.405Z"
            stroke={theme.body}
            strokeWidth="4"
          />
          <path
            className="myHexagon2"
            d="M147.455 73.5953L211.5 36.6188C213.975 35.1898 217.025 35.1898 219.5 36.6188L283.545 73.5953C286.02 75.0244 287.545 77.6654 287.545 80.5235L287.545 154.477C287.545 157.335 286.02 159.976 283.545 161.405L219.5 198.381C217.025 199.81 213.975 199.81 211.5 198.381L147.455 161.405C144.98 159.976 143.455 157.335 143.455 154.477L143.455 80.5235C143.455 77.6654 144.98 75.0244 147.455 73.5953Z"
            stroke={theme.body}
            strokeWidth="4"
          />
          <text
            className="letter_B"
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill={theme.body}
            fontSize="120"
            fontWeight="700"
            fontFamily="Arial, sans-serif"
          >
            BS
          </text>
        </svg>

        {/* signature drawn below the hexagon */}
        <svg
          className="signature-svg"
          width="420"
          height="96"
          viewBox="0 0 420 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* filled text under the stroke; becomes visible after draw */}
          <text
            className="signature-fill"
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill={theme.body}
            fontSize="40"
            fontFamily="Brush Script MT, Pacifico, cursive"
            opacity="0"
          >
            Balaji Sakthivel
          </text>

          {/* stroked text for drawing animation */}
          <text
            className="signature-text"
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="none"
            stroke={theme.body}
            strokeWidth="2.2"
            fontSize="40"
            fontFamily="Brush Script MT, Pacifico, cursive"
          >
            Balaji Sakthivel
          </text>
        </svg>

        <div className="typing-container">
          <h1 className="typing-text" style={{ color: theme.text }}>
            <span className="typed-name"></span>
            <span className="cursor">|</span>
          </h1>
        </div>
      </div>
    );
  }

  componentDidMount() {
    // set the browser tab title when the splash/loader mounts
    document.title = "M. Balaji Sakthivel | Portfolio";
    const name = "Balaji Sakthivel";
    const typedElement = document.querySelector(".typed-name");
    const cursor = document.querySelector(".cursor");
    let index = 0;

    // Start typing after signature animation finishes
    setTimeout(() => {
      const typingInterval = setInterval(() => {
        if (index < name.length) {
          typedElement.textContent += name.charAt(index);
          index++;
        } else {
          clearInterval(typingInterval);
          // Remove cursor after typing is done
          setTimeout(() => {
            cursor.style.display = "none";
          }, 500);
        }
      }, 100); // 100ms per character
    }, 3000);
  }
}

export default LogoLoader;
