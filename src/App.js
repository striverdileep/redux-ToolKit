import logo from './logo.svg';
import './App.css';

function App() {
  let postId=1;
  return (
    <div className="App">
      <h1>Welcome to posts and Comments</h1>
      <form onSubmit={}>
        <label>Enter post id(1-100)</label><br></br>
        <input type="number" /><br></br>
        <button type='submit'>submit</button>
      </form>
    </div>
  );
}

export default App;
