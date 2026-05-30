import { useEffect, useState } from "react";
import { client, urlFor } from "./sanity";

const App = () => {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    client
      .fetch(`*[_type == "product"]`)
      .then((data) => {
        setProducts(data);
      });

  }, []);

  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Products
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {products.map((item) => (

          <div
            key={item._id}
            className="border border-zinc-800 p-6 rounded-2xl"
          >

            {item.image && (

              <img
                src={urlFor(item.image).url()}
                alt={item.title}
                className="w-full h-60 object-cover rounded-xl mb-4"
              />

            )}

            <h2 className="text-2xl font-bold">
              {item.title}
            </h2>

            <p className="mt-2 text-zinc-400">
              {item.description}
            </p>

            <p className="mt-4 text-xl">
              {item.price}
            </p>

          </div>

        ))}

      </div>

    </main>
  );
};

export default App;