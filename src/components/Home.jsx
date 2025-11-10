import style from "./Home.module.css";

const Home = ({ onExit }) => {
  return (
    <>
      <div className={style.main}>
        <h1>Home</h1>
        <h2>welcome to my application</h2>
        <p>
          <button type="button" onClick={onExit}>
            Exit
          </button>
        </p>
      </div>
    </>
  );
};

export default Home;
