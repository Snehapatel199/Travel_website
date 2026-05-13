import React, { useRef } from "react";
import "./searchbar.css";
import { Form, FormGroup } from "reactstrap";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {

    const locationRef = useRef('')
    const distanceRef = useRef(0)
    const maxGroupSizeRef = useRef(0)
    const navigate = useNavigate();


    const searchHandler = () => {
        const location = locationRef.current.value
        const distance = distanceRef.current.value
        const maxGroupSize = maxGroupSizeRef.current.value
        if(location === '' || distance === '' || maxGroupSize === '') {
            return alert('All fields are required!')
        }

        navigate(
          `/tours/search?city=${encodeURIComponent(
            location
          )}&distance=${encodeURIComponent(distance)}&maxGroupSize=${encodeURIComponent(
            maxGroupSize
          )}`
        );
    }

  return (
    <div className="search_bar">
      <Form className="d-flex align-items-center justify-content-between gap-4" onSubmit={(e)=>e.preventDefault()}>

        {/* Location */}
        <FormGroup className="d-flex gap-3 form_group">
          <span><i className="ri-map-pin-line"></i></span>
          <div>
            <h6>Location</h6>
            <input type="text" placeholder="Where are you going?" ref={locationRef} />
          </div>
        </FormGroup>

        {/* Distance */}
        <FormGroup className="d-flex gap-3 form_group">
          <span><i className="ri-map-pin-time-line"></i></span>
          <div>
            <h6>Distance</h6>
            <input type="number" placeholder="Distance km" ref={distanceRef} />
          </div>
        </FormGroup>

        {/* Max People */}
        <FormGroup className="d-flex gap-3 form_group form_group-last">
          <span><i className="ri-group-line"></i></span>
          <div>
            <h6>Max People</h6>
            <input type="number" placeholder="0" ref={maxGroupSizeRef} />
          </div>
        </FormGroup>

        {/* Search */}
        <span className="search_icon" role="button" tabIndex={0} onClick={searchHandler} onKeyDown={(e)=>{ if(e.key==='Enter') searchHandler();}}>
          <i className="ri-search-line"></i>
        </span>

      </Form>
    </div>
  )
}

export default SearchBar