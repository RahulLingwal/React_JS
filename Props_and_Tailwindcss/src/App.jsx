import Card from "./components/Card";

function App() {
  return (
    <>
      <div className="flex justify-center gap-5">
        <Card username="Alexa" btnText="Visit Profile" />
        <Card username="Sakshi" />
      </div>
    </>
  );
}

export default App;
