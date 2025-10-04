import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { AbsoluteFill, Img, staticFile, Series, useCurrentFrame } from "remotion";
const TalkingCharacter = ({ line }) => {
  const frame = useCurrentFrame();
  const showTalking = line.talkingImage && Math.floor(frame / 6) % 2 === 0;
  const imageSrc = showTalking ? line.talkingImage : line.image;
  const getFinalSrc = (src) => {
    if (!src) return void 0;
    if (src.startsWith("http") || src.startsWith("data:")) {
      return src;
    }
    return staticFile(src);
  };
  return /* @__PURE__ */ jsxDEV(
    Img,
    {
      src: getFinalSrc(imageSrc),
      style: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover"
      }
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 18,
      columnNumber: 9
    }
  );
};
const DialogueComposition = ({ dialogue }) => {
  return /* @__PURE__ */ jsxDEV(Series, { children: dialogue.map((line, index) => /* @__PURE__ */ jsxDEV(Series.Sequence, { durationInFrames: 90, children: /* @__PURE__ */ jsxDEV(
    AbsoluteFill,
    {
      style: {
        backgroundColor: "#1a1a2e",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: '"IM Fell English SC", serif'
      },
      children: [
        /* @__PURE__ */ jsxDEV(TalkingCharacter, { line }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 45,
          columnNumber: 25
        }),
        /* @__PURE__ */ jsxDEV(
          "div",
          {
            style: {
              position: "absolute",
              bottom: "50px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "calc(100% - 60px)",
              maxWidth: "800px"
            },
            children: [
              /* @__PURE__ */ jsxDEV("div", { style: { position: "relative", width: "100%", zIndex: 1 }, children: /* @__PURE__ */ jsxDEV("div", { style: {
                textAlign: "center",
                position: "relative",
                display: "inline-block",
                margin: "0 auto",
                zIndex: 2,
                backgroundColor: "#111317",
                color: "#f0e6d6",
                fontSize: "28px",
                padding: "2px 30px",
                border: "2px solid #a3b1b5",
                borderRadius: "50px",
                boxShadow: "0 0 15px rgba(0,0,0,0.7)",
                transform: "translateY(50%)"
              }, children: line.character.toUpperCase() }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 57,
                columnNumber: 33
              }) }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 56,
                columnNumber: 29
              }),
              /* @__PURE__ */ jsxDEV(
                "div",
                {
                  style: {
                    position: "relative",
                    backgroundColor: "rgba(17, 19, 23, 0.9)",
                    border: "2px solid #5a6d73",
                    borderRadius: "8px",
                    padding: "40px 25px 25px",
                    backdropFilter: "blur(3px)",
                    boxShadow: "0 5px 25px rgba(0,0,0,0.5)",
                    color: "#fff",
                    fontSize: "32px",
                    lineHeight: "1.4",
                    textAlign: "left"
                  },
                  children: line.text
                },
                void 0,
                false,
                {
                  fileName: "<stdin>",
                  lineNumber: 75,
                  columnNumber: 29
                }
              )
            ]
          },
          void 0,
          true,
          {
            fileName: "<stdin>",
            lineNumber: 46,
            columnNumber: 25
          }
        )
      ]
    },
    void 0,
    true,
    {
      fileName: "<stdin>",
      lineNumber: 37,
      columnNumber: 21
    }
  ) }, index, false, {
    fileName: "<stdin>",
    lineNumber: 36,
    columnNumber: 17
  })) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 34,
    columnNumber: 9
  });
};
export {
  DialogueComposition
};
