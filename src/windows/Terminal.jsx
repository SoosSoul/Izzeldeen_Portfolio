import WindowControls from "#components/WindowControls";
import { techStack } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import React from "react";
import { FaCheck, FaFlag } from "react-icons/fa";

const Terminal = () => {
  return (
    <>
      <div id="window-header">
        <WindowControls target="terminal" />
        <h2>Soul</h2>
      </div>

      <div className="techstack">
        <p>
          <span className="font-bold">@Izzeldeen %</span>
          Show Soul
        </p>
        <div className="label">
          <p className="w-32">Category</p>
          <p>Technology</p>
        </div>
        <ul className="content">
          {techStack.map(({ category, items }) => (
            <li key={category} className="flex items-center">
              <FaCheck className="check" size={20} />
              <h3>{category}</h3>
              <ul>
                {items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="footnote">
          <p>
            <FaCheck size={20} /> 5 Of 5 Stacks Loaded Successfully (100%)
          </p>
          <p className="text-black">
            <FaFlag size={15} fill="black" />
            Render Time: 6ms
          </p>
        </div>
      </div>
    </>
  );
};

const TerminalWindow = WindowWrapper(Terminal, "terminal");

export default TerminalWindow;
