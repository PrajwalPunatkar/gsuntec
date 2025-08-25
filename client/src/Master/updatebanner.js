import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export const EditScholInfo = () => {
  const [SchoolLogo, setSchoolLogo] = useState(null);
  const [SchoolInfouser, setSchoolInfoUser] = useState({
    title: "",
    description: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setSchoolInfoUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    const SchoolInfoData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:4002/api/getSingleBanner/${id}`
        );
        setSchoolInfoUser(response.data);
      } catch (error) {
        console.error("There was an error!", error);
      }
    };
    SchoolInfoData();
  }, [id]);

  const submitForm = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", SchoolInfouser.title);
    formData.append("description", SchoolInfouser.description);

    if (SchoolLogo) {
      formData.append("image", SchoolLogo);
    }

    try {
      const response = await axios.put(
        `http://localhost:4002/api/updateBanner/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      alert("Data Updated Successfully!");
      setSchoolInfoUser(response.data.data);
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
                  value={SchoolInfouser.title}
                  onChange={changeHandler}
                  className="form-control"
                  name="title"
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <input
                  type="text"
                  value={SchoolInfouser.description}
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
                  onChange={(e) => setSchoolLogo(e.target.files[0])}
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
