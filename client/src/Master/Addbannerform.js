import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

  export const BannerAdd = () => {
    const users = {
      title:"",
      description: "",
    };
    const [BannerUser, setBannerUser] = useState(users);
    const [Bannerimage, setBannerImage] = useState(null);
    const navigate = useNavigate();
  
    const inputHandler = (e) => {
      const { name, value } = e.target;
      setBannerUser({ ...BannerUser, [name]: value });
      console.log(BannerUser);
    };
  
    const submitForm = async (e) => {
      e.preventDefault();
  
      const formData = new FormData();
      formData.append("title",BannerUser.title);
      formData.append("description", BannerUser.description);
  
      if (Bannerimage) {
        formData.append("image", Bannerimage);
      }
      try {
        const response = await axios.post(
          "http://localhost:4002/api/createaddBanner",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        setBannerUser(response.data)
        navigate("/Master/Banner");
         alert("Data Added successfully!")
      } catch (error) {
        console.error("There was an error!", error);
      }
    };
  
    return (
      <div className="container home-details">
        <div className="adduser">
          <Link to="/Master/Banner">Back</Link>
          <h3>Add Banner Data</h3>
          <form className="row" onSubmit={submitForm}>
           
            <div className="col-lg-6 col-md-6 col-sm-12 inputform">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                onChange={inputHandler}
                value={BannerUser.title}
                id="title"
                name="title"
                placeholder="title"
              />
            </div>

            <div className="col-lg-6 col-md-6 col-sm-12 inputform">
              <label htmlFor="Bannerimage">Image</label>
              <input
                type="file"
                onChange={(e) => setBannerImage(e.target.files[0])}
              />
            </div>
  
            <div className="col-lg-6 col-md-6 col-sm-12 inputform">
              <label htmlFor="description">Description</label>
              <input
                type="text"
                onChange={inputHandler}
                value={BannerUser.description}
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