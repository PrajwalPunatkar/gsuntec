import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';



export const ProductsPanel = () => {

   const [products, setProducts] = useState([]);
   const [showModal, setShowModal] = useState(false);
   const [viewProduct, setviewProduct] = useState(null);
   const [showViewModal, setShowViewModal] = useState(false);
   const [editingBanner, setEditingBanner] = useState(null);


  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:4002/api/getProduct');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleDelete = async (id) => {
  if (window.confirm("Are you sure you want to delete this Product?")) {
    try {
      await axios.delete(`http://localhost:4002/api/deleteProduct/${id}`);
      fetchProducts(); 
    } catch (error) {
      console.error('Error deleting Product:', error);
    }
  }
};

const handleAddProduct = () => {
  fetchProducts(); 
  setShowModal(false);
  setEditingBanner(null);
};

 return (  
       <div className="container mt-5">
        <div className="add-btn"><button className="btn btn-success text-white" onClick={() => setShowModal(true)}>
          Add Products
        </button></div>
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr >
            <th colSpan="4" className=" text-center bg-white fs-4">Product Table</th>
          </tr>
          <tr>
            <th className="text-white">Product Image</th>
            <th className="text-white">Title</th>
            <th className="text-white">Description</th>
            <th className="text-white">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((Product, index) => (
            <tr key={index}>
              <td>
                <img 
                  src={`http://localhost:4002/uploads/${Product.image}`} 
                  alt="Banner" 
                  style={{ width: '100px', height: 'auto' }} 
                />
              </td>
              <td><strong>{Product.title}</strong></td>
              <td>{Product.description}</td>
              <td>
                <Link to={`/update-Product/${Product._id}`}>
                <button className="btn btn-primary btn-sm me-1"><i class="fa-solid fa-pen-to-square"></i></button>
                </Link>
                <button 
                    className="btn btn-danger btn-sm me-1"
                    onClick={() => handleDelete(Product._id)}
                  >
                    <i class="fa-solid fa-trash"></i>
                  </button>                
                  <button 
                  className="btn btn-info btn-sm"
                  onClick={() => {
                    setviewProduct(Product);
                    setShowViewModal(true);
                  }}
                >
                  <i class="fa-solid fa-eye"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Modal */}
      {showModal && (
        <div className="modal show fade d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingBanner ? "Edit Banner" : "Add New Banner"}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <ProductAdd onAdd={handleAddProduct} />
              </div>
            </div>
          </div>
        </div>
      )}

      {viewProduct && (
  <div className={`modal fade ${showViewModal ? 'show d-block' : ''}`} tabIndex="-1">
    <div className="modal-dialog modal-lg">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Product Details</h5>
          <button type="button" className="btn-close" onClick={() => setShowViewModal(false)}></button>
        </div>
        <div className="modal-body">
          <h4>{viewProduct.title}</h4>
          <p>{viewProduct.description}</p>
          {viewProduct.image && (
            <img
              src={`http://localhost:4002/uploads/${viewProduct.image}`}
              alt="Banner"
              className="img-fluid rounded"
            />
          )}
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={() => setShowViewModal(false)}>
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
)}
    </div>
  );
};


  export const ProductAdd = () => {
    const users = {
      title:"",
      description: "",
    };
    const [ProductUser, setProductUser] = useState(users);
    const [Productimage, setProductimage] = useState(null);
    const navigate = useNavigate();
  
    const inputHandler = (e) => {
      const { name, value } = e.target;
      setProductUser({ ...ProductUser, [name]: value });
      console.log(ProductUser);
    };
  
    const submitForm = async (e) => {
      e.preventDefault();
  
      const formData = new FormData();
      formData.append("title",ProductUser.title);
      formData.append("description", ProductUser.description);
  
      if (Productimage) {
        formData.append("image", Productimage);
      }
      try {
        const response = await axios.post(
          "http://localhost:4002/api/createProduct",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        setProductUser(response.data)
        navigate("/Master/Banner");
         alert("Data Added successfully!")
      } catch (error) {
        console.error("There was an error!", error);
      }
    };
  
    return (
      <div className="container home-details">
        <div className="adduser">
          <Link to="/Master/Product">Back</Link>
          <h3>Add Product Data</h3>
          <form className="row" onSubmit={submitForm}>
           
            <div className="col-lg-6 col-md-6 col-sm-12 inputform">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                onChange={inputHandler}
                value={ProductUser.title}
                id="title"
                name="title"
                placeholder="title"
              />
            </div>

            <div className="col-lg-6 col-md-6 col-sm-12 inputform">
              <label htmlFor="Productimage">Image</label>
              <input
                type="file"
                onChange={(e) => setProductimage(e.target.files[0])}
              />
            </div>
  
            <div className="col-lg-6 col-md-6 col-sm-12 inputform">
              <label htmlFor="description">Description</label>
              <input
                type="text"
                onChange={inputHandler}
                value={ProductUser.description}
                id="description"
                name="description"
                placeholder="Description"
              />
            </div>
  
            <div className="mobilesubmitform">
              <button type='submit'>Add User</button>
            </div>
          </form>
        </div>
      </div>
    );
  };


export const EditProductInfo = () => {
  const [ProductImage, setProductImage] = useState(null);
  const [ProductInfoUser, setProductInfoUser] = useState({
    title: "",
    description: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setProductInfoUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    const ProductInfoData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:4002/api/getSingleProduct/${id}`
        );
        setProductInfoUser(response.data);
      } catch (error) {
        console.error("There was an error!", error);
      }
    };
    ProductInfoData();
  }, [id]);

  const submitForm = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", ProductInfoUser.title);
    formData.append("description", ProductInfoUser.description);

    if (ProductImage) {
      formData.append("image", ProductImage);
    }

    try {
      const response = await axios.put(
        `http://localhost:4002/api/updateProduct/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      alert("Data Updated Successfully!");
      setProductInfoUser(response.data.data);
      navigate("/SchoolInfo");
    } catch (error) {
      console.error("There was an error!", error);
    }
  };

  return (
    <div
      className="modal fade show"
      id="update_heading"
      tabIndex={-1}
      role="dialog"
      style={{
        display: "block",
        paddingRight: 18,
        marginTop: 90,
        paddingBottom: 50,
      }}
      aria-modal="true"
    >
      <div className="modal-dialog" role="document">
        <form onSubmit={submitForm}>
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit</h5>
              <Link to="/SchoolInfo">
                <button
                  type="button"
                  className="close"
                  aria-label="Close"
                  style={{
                    position: "relative",
                    left: "380px",
                    backgroundColor: "#064a76",
                    color: "white",
                    padding: 4,
                  }}
                >
                  <span aria-hidden="true">
                    <i className="fa-solid fa-xmark close-btn"></i>
                  </span>
                </button>
              </Link>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={ProductInfoUser.title}
                  onChange={changeHandler}
                  className="form-control"
                  name="title"
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <input
                  type="text"
                  value={ProductInfoUser.description}
                  onChange={changeHandler}
                  className="form-control"
                  name="description"
                />
              </div>
              <div className="form-group">
                <label>
                  Image{" "}
                  <span style={{ color: "red" }}>
                    (Image must be at least 90x100%)
                  </span>
                </label>
                <input
                  type="file"
                  className="form-control"
                  onChange={(e) => setProductImage(e.target.files[0])}
                />
              </div>
            </div>

            <div className="modal-footer">
              <Link to="/SchoolInfo">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-dismiss="modal"
                >
                  Close
                </button>
              </Link>
              <button type="submit" className="btn btn-primary">
                Update
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

