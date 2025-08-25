import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import  { BannerAdd } from './Addbannerform.js'; 
import axios from 'axios';
import { Link } from 'react-router-dom';



const AdminPanel = () => {

   const [banners, setBanners] = useState([]);
   const [showModal, setShowModal] = useState(false);
   const [viewBanner, setViewBanner] = useState(null);
   const [showViewModal, setShowViewModal] = useState(false);
   const [editingBanner, setEditingBanner] = useState(null);


  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const response = await axios.get('http://localhost:4002/api/getBanners');
      setBanners(response.data);
    } catch (error) {
      console.error('Error fetching banners:', error);
    }
  };

  const handleDelete = async (id) => {
  if (window.confirm("Are you sure you want to delete this banner?")) {
    try {
      await axios.delete(`http://localhost:4002/api/deleteBanner/${id}`);
      fetchBanners(); 
    } catch (error) {
      console.error('Error deleting banner:', error);
    }
  }
};

const handleAddBanner = () => {
  fetchBanners(); 
  setShowModal(false);
  setEditingBanner(null);
};

 return (  
       <div className="container mt-5">
        <div className="add-btn"><button className="btn btn-success text-white" onClick={() => setShowModal(true)}>
          Add Banner
        </button></div>
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr >
            <th colSpan="4" className=" text-center bg-white fs-4">Banner Table</th>
          </tr>
          <tr>
            <th className="text-white">Banner Image</th>
            <th className="text-white">Title</th>
            <th className="text-white">Description</th>
            <th className="text-white">Actions</th>
          </tr>
        </thead>
        <tbody>
          {banners.map((banner, index) => (
            <tr key={index}>
              <td>
                <img 
                  src={`http://localhost:4002/uploads/${banner.image}`} 
                  alt="Banner" 
                  style={{ width: '100px', height: 'auto' }} 
                />
              </td>
              <td><strong>{banner.title}</strong></td>
              <td>{banner.description}</td>
              <td>
                <Link to={`/update-banner/${banner._id}`}>
                <button className="btn btn-primary btn-sm me-1 text-white"><i class="fa-solid fa-pen-to-square"></i></button>
                </Link>
                <button 
                    className="btn btn-danger btn-sm me-1 text-white"
                    onClick={() => handleDelete(banner._id)}
                  >
                    <i class="fa-solid fa-trash"></i>
                  </button>                
                  <button 
                  className="btn btn-info btn-sm text-white"
                  onClick={() => {
                    setViewBanner(banner);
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
                <BannerAdd onAdd={handleAddBanner} />
              </div>
            </div>
          </div>
        </div>
      )}

      {viewBanner && (
  <div className={`modal fade ${showViewModal ? 'show d-block' : ''}`} tabIndex="-1">
    <div className="modal-dialog modal-lg">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Banner Details</h5>
          <button type="button" className="btn-close" onClick={() => setShowViewModal(false)}></button>
        </div>
        <div className="modal-body">
          <h4>{viewBanner.title}</h4>
          <p>{viewBanner.description}</p>
          {viewBanner.image && (
            <img
              src={`http://localhost:4002/uploads/${viewBanner.image}`}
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
       

export default AdminPanel;
