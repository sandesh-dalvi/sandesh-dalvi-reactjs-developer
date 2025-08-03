import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { getThemeClasses } from "../utils/ThemeClasses";
import type { Product } from "../utils/types";

const PRODUCTS_URL = "https://fakestoreapi.com/products";

const Products = () => {
  const themeContext = useTheme();
  if (!themeContext) return null;
  const { theme } = themeContext;

  const classes = getThemeClasses(theme);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduucts = async () => {
      try {
        setLoading(true);

        const res = await fetch(`${PRODUCTS_URL}?limit=6`);

        if (!res.ok) {
          throw new Error("Failed to fetch products!");
        }

        const data = await res.json();
        setProducts(data);
        setError(null);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred.");
        setLoading(false);
      }
    };

    fetchProduucts();
  }, []);

  if (loading) {
    return (
      <main className={classes.main}>
        <div className={classes.content1}>
          <p className={classes.cardTitle}>Loading products...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className={classes.main}>
        <div className={classes.content1}>
          <p className={classes.cardTitle}>Error loading products: {error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className={classes.main}>
      <div className={classes.content1}>
        <h1 className={classes.title}>Our Products</h1>

        <p className={classes.paraText}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis,
          sapiente?
        </p>
      </div>

      <div className={classes.content2}>
        <div className={classes.grid}>
          {products.map((product) => (
            <div key={product.id} className={classes.productCard}>
              <img
                src={product.image}
                alt={product.title}
                className={classes.productImage}
              />
              <div className="p-4">
                <h3 className={classes.productCardTitle}>{product.title}</h3>
                <p className={`${classes.paraText} text-sm mb-3`}>
                  {product.description.length > 100
                    ? `${product.description.substring(0, 100)}...`
                    : product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Products;
