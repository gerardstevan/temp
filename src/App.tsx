import { useState } from "react";
import "./App.css";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };
  const bearImages = [
    "https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif",
    "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExZzU5MWIwYXR5Z3BwMndsbjZnczBmZjVpZGQ5cTN1OHVodTQyOTFscSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/0x65HPQY1i9pGTmNsM/giphy.gif",
    //"https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZTc5cXJobWsyZm16ZTdxNDhwN3R3ZXAzaTEwOGVwYzk0Ymw1azRnNiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/b1IIPjxZOkt7DlQ0sG/giphy.gif",
    "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZzlsaHpxcGQzdXJ1cmY2eDNlYnpzcmVxa29vOGxpa2diazJoOHZnZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/cHASA7EYwCU7cH7Y6Y/giphy.gif",
    "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZDVwOWx6cDF6Z3d1dmQ4ZmJ6OGU2dnFsZGd1aTA0amhpcXQ2ZTN3YiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/iG0pIwSZ0yinC76TeG/giphy.gif",
    "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExdDg1MWw4MmxtbWxsanV0dDZvNnllajJ5MnIwY3J6cm44eThldXZoaiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/CumzjGEnkK01Fnr3wm/giphy.gif",
    "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExcjNldXJvZmdkcnNycjZkemJxZjZ2b203aDFhaWxmM2dhMXdkdzE5NiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/BjxvqBwlvv8qnLMkYe/giphy.gif",
    "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ29hczRkbzZwbWt2Mnk1NXMzcTltNm1iOXI0dTk4Z3lkc2M2bWQzeSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/7AzEXdIb1wyCTWJntb/giphy.gif",
    "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExMnZzN3Z4aDJ0NnRiMGdneXRod2YyOTJ0NjFwenF3NDJiNGNtMXdvaiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/7K95K2SuBOaBaXXlGH/giphy.gif",
    "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExejJibjI1dHIxemd5NGhyMXM5MmlzZTBvZ2d0b21lamV5aWdneWtybSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/8GYCiKY595P5tBvXWI/giphy.gif",
    "https://drive.google.com/thumbnail?id=1Q--gnqO_fJQNGV7-NpHAom5JQd6rhvp4&sz=w1000", //"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHQ0qkP68TrArQkBKx8yNYtosXYGx-UReZNg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyseEjqELHNwZo2ntOFmhglTm37Qn99QpFKw&s",
    "https://i.pinimg.com/736x/bc/de/72/bcde720b2cc956475725ff6ba7f2cbc1.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwQvvDwpqO6JXgH-l9OECWTKxiLbtv08pRZw&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2O9IIAsvZU-PyO2Q8phZFlLjgV9_Sv644GA&s",
  ];
  const currentBearImage = bearImages[Math.min(noCount, bearImages.length - 1)];

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "100% sure?",
      "Are you absolutely sure?",
      "Are you absolutely absolutely sure?",
      "I'm gonna cry...",
      "You're breaking my heart...",
      "Don't go breaking my heart...",
      "Let's go eat Macs",
      "Indomie aja kali ya",
      "Wait till next year bro",
      "This means war",
    ];

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="valentine-container">
      {yesPressed ? (
        <>
          <img
            alt="bear kissing"
            src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
          />
          <div className="text-container">Yay!!!</div>
        </>
      ) : (
        <>
          <img
            className="h-[200px]"
            style={{ width: "400px", height: "240px" }}
            alt="bear reaction"
            src={currentBearImage}
          />
          <h1 className="text-container">
            Will you be my bbybro this Valentine?{" "}
          </h1>
          <div>
            <button
              className="yes-button"
              style={{ fontSize: yesButtonSize }}
              onClick={() => setYesPressed(true)}
            >
              Yes
            </button>

            <button className="no-button" onClick={handleNoClick}>
              {noCount === 0 ? "No" : getNoButtonText()}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
