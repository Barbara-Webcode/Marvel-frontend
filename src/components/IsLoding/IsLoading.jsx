import "./isLoading.css";

const IsLoading = () => {
  return (
    <div className="container">
      <section className="loading">
        <p>Chargement en cours ... </p>
        <span className="loader"></span>
      </section>
    </div>
  );
};

export default IsLoading;
