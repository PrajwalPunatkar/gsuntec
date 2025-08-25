import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';



export const SubProductsPanel = () => {
    const [product, setProducts] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await axios.get('http://localhost:4002/api/getsubProduct');
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    return (
        <div className="container mt-5">

            {product.map((prod, index) => (
                <div className="container my-5">
                    <h2 className="text-primary fw-bold mb-3">{prod.heading}</h2>

                    <h4 className="text-uppercase text-secondary mb-3">
                        {prod.title}
                    </h4>

                    <p className="text-muted mb-4">{prod.description}</p>

                    <h5 className="text-dark fw-semibold mb-3">{prod.subHeading}</h5>

                    <ul className="list-group list-group-flush">
                        <li key={index} className="list-group-item">
                            <i className="fas fa-check-circle text-success me-2"></i>
                            {prod}
                        </li>
                    </ul>
                </div>
            ))}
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
                    `http://localhost:4002/api/getSinglesubProduct/${id}`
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
                `http://localhost:4002/api/updatesubProduct/${id}`,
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

