import Counter from "./components/card";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg text-center p-6 mt-4">
        <Counter />
      </div>
    </div>
  );
}

export default App;
