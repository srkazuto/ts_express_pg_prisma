// src/pages/Dashboard.tsx
import { useState, useEffect } from "react";
import * as UI from "../library/primereact";
import { getProducts, deleteProductById } from "../services/Products";
import type { Product } from "../types/Products";
import Swal from "sweetalert2";
import "../css/PagesStyles/Dashboard.css";

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleDelete = async (product: Product) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: `Do you want to delete "${product.name}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#b71c1c",
      cancelButtonColor: "#2e2e3a",
      confirmButtonText: "Delete",
    });

    if (result.isConfirmed) {
      try {
        await deleteProductById(product.id);
        setProducts(products.filter((p) => p.id !== product.id));
        Swal.fire("Deleted!", "Product has been deleted.", "success");
      } catch (error) {
        Swal.fire("Error", "Could not delete product.", "error");
      }
    }
  };

  const openSearchModal = () => {
    setModalVisible(true);
    setSearching(true);

    setTimeout(() => {
      const filtered = products.filter(
        (p) =>
          p.id.toString().includes(searchTerm) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSearchResults(filtered);
      setSearching(false);
    }, 800);
  };

  const priceBodyTemplate = (rowData: Product) => (
    <span style={{ color: "#00aaff", fontWeight: "bold" }}>
      ${Number(rowData.price).toFixed(2)}
    </span>
  );

  const stockBodyTemplate = (rowData: Product) => (
    <span style={{ color: rowData.stock > 0 ? "#00ff99" : "#ff4d4d", fontWeight: "bold" }}>
      {rowData.stock}
    </span>
  );

  const imageBodyTemplate = (rowData: Product) => (
    <UI.Image
      src={rowData.imageUrl || "https://www.xtr-global.de/assets/images/9/msi-gaming-laptop-mieten-465a26e9.jpg"}
      alt={rowData.name}
      width="60"
      height="60"
      imageClassName="product-image"
    />
  );

  const actionBodyTemplate = (rowData: Product) => (
    <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
      <UI.Button
        label="Delete"
        className="p-button-danger p-button-sm"
        onClick={() => handleDelete(rowData)}
      />
    </div>
  );

  if (loading) {
    return (
      <div className="loading-container">
        <UI.ProgressSpinner style={{ width: "150px", height: "150px" }} />
        <h1>Loading Dashboard...</h1>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h1>Products</h1>

      {/* Search Input with Icon */}
      <div className="datatable-filter-container" style={{ justifyContent: "center" }}>
        <div style={{ position: "relative", width: "300px" }}>
          <i
            className="pi pi-search"
            style={{
              position: "absolute",
              left: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#00aaff",
              fontSize: "1.2rem",
            }}
          ></i>
          <UI.InputText
            value={searchTerm}
            placeholder="Search by ID or Category..."
            onChange={(e) => setSearchTerm(e.target.value)}
            className="p-inputtext-lg"
            style={{ paddingLeft: "35px", width: "100%" }}
          />
        </div>
        <UI.Button
          label="Search"
          icon="pi pi-search"
          style={{ marginLeft: "10px" }}
          onClick={openSearchModal}
        />
      </div>

      {/* Main DataTable */}
      <UI.DataTable
        value={products}
        responsiveLayout="scroll"
        paginator
        rows={10}
        className="p-datatable-gridlines p-datatable-striped"
        style={{ width: "100%" }}
      >
        <UI.Column field="id" header="ID" style={{ width: "5%" }} />
        <UI.Column field="imageUrl" header="Image" body={imageBodyTemplate} style={{ width: "10%" }} />
        <UI.Column field="name" header="Name" style={{ width: "25%" }} />
        <UI.Column field="price" header="Price" body={priceBodyTemplate} style={{ width: "15%" }} />
        <UI.Column field="stock" header="Stock" body={stockBodyTemplate} style={{ width: "15%" }} />
        <UI.Column field="category" header="Category" style={{ width: "15%" }} />
        <UI.Column header="Actions" body={actionBodyTemplate} style={{ width: "15%" }} />
      </UI.DataTable>

      {/* Modal Search */}
      <UI.Dialog
        header={`Search results: "${searchTerm}"`}
        visible={modalVisible}
        style={{ width: "90vw", maxWidth: "1200px" }}
        modal
        onHide={() => setModalVisible(false)}
        blockScroll
        draggable={false}
        resizable={false}
        className="p-dialog-custom"
      >
        {searching ? (
          <div className="loading-container">
            <UI.ProgressSpinner style={{ width: "120px", height: "120px" }} />
            <h2>Searching...</h2>
          </div>
        ) : (
          <>
            <UI.DataTable
              value={searchResults}
              responsiveLayout="scroll"
              paginator
              rows={5}
              className="p-datatable-gridlines p-datatable-striped"
              style={{ width: "100%" }}
            >
              <UI.Column field="id" header="ID" style={{ width: "5%" }} />
              <UI.Column field="imageUrl" header="Image" body={imageBodyTemplate} style={{ width: "10%" }} />
              <UI.Column field="name" header="Name" style={{ width: "25%" }} />
              <UI.Column field="price" header="Price" body={priceBodyTemplate} style={{ width: "15%" }} />
              <UI.Column field="stock" header="Stock" body={stockBodyTemplate} style={{ width: "15%" }} />
              <UI.Column field="category" header="Category" style={{ width: "15%" }} />
              <UI.Column header="Actions" body={actionBodyTemplate} style={{ width: "15%" }} />
            </UI.DataTable>
          </>
        )}
      </UI.Dialog>
    </div>
  );
}
