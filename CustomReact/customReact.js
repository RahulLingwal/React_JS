const rootElement = document.getElementById("root");

const reactElement = {
  type: "a",
  props: {
    href: "https://google.com",
    target: "_self",
  },
  text: "Click to visit Google",
};

function customRender(container, reactElement) {
  const domElement = document.createElement(reactElement.type);
  domElement.innerText = reactElement.text;

  for (let prop in reactElement.props) {
    domElement.setAttribute(prop, reactElement.props[prop]);
  }

  container.appendChild(domElement);
}

customRender(rootElement, reactElement);
