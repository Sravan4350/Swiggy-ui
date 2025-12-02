import { useEffect, useState } from "react";
import axios from 'axios';
import Restaurants from "../Restaurants/Restaurants";
import "./BodyComponent.css";

const BodyComponent = () => {

  const [listOfRestaurants, setAllRestaurents] = useState([]);
  const [filtererdList, setFilteredList] = useState([])
  const [search, setSearch] = useState("")

  const onClickTopRating = () => {
    const filteredItem = listOfRestaurants.filter(item => (item.info.avgRating) > 4)
    setFilteredList(filteredItem);
  };

  const onChangeName = (event) => {
    let value = event.target.value
    setSearch(value)
    const filterlist = listOfRestaurants.filter(restro =>
      restro.info.name.toLowerCase().includes(value.toLowerCase())
    )
    setFilteredList(filterlist);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const apiData = await axios.get("https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.2438457&lng=80.1706266&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const response = apiData.data.data;
        const extractedData = response?.cards[1].card?.card?.gridElements?.infoWithStyle?.restaurants;
        setAllRestaurents(extractedData);
        setFilteredList(extractedData)
      } catch (error) {
        console.error("Error");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="body-root">
      <div className="search-box">
        <input value={search} onChange={onChangeName} placeholder="Search" className="search-input" type="text" />
        <button onClick={onClickTopRating} className="search-btn">Filter Top Rated Restaurants</button>
      </div>

      <div className="restro-grid">
        {filtererdList.map((restro, index) => (
          <Restaurants key={restro?.info?.id?? index} restro={restro} />
        ))}
      </div>
    </div>
  );
};

export default BodyComponent;
