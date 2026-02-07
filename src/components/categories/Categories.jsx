import "./Categories.css"
import new_imgs2 from "../../assets/IMG.png"
import new_imgs3 from "../../assets/IMG (1).png"
import { DATA } from "../data"
const Categories = () => {
    const filters = [
        { label: "Color: White" },
        { label: "Color: Gray" },
        { label: "Price: $25.00 - $350.00" },
        { label: "Brand: Apple" },
    ];
    return (
        <div className='categories_container'>
            <div className="categories">
                <div className="categories_img">
                    <div class="sidebar">
                        <h3 class="sidebar-title">Categories</h3>

                        <div class="category-box">
                            <div class="category-header">
                                Smartphone (30)
                            </div>
                            <ul class="category-list">
                                <li>iPhone (25)</li>
                                <li>Samsung (10)</li>
                                <li>Nokia (5)</li>
                                <li>Oppo (3)</li>
                            </ul>
                        </div>

                        <ul class="category-simple">
                            <li>Laptop (42)</li>
                            <li>TV (25)</li>
                            <li>Audio (12)</li>
                            <li>Tablet (8)</li>
                            <li>Accessory (20)</li>
                        </ul>
                        <h2>New Posts</h2>
                        <div className="cards">
                            <img src={new_imgs3} alt="" />
                            <p>Lorem ipsum dolor sit amet consectetur ulla pretium.</p>
                        </div>
                        <div className="cards">
                            <img src={new_imgs3} alt="" />
                            <p>Lorem ipsum dolor sit amet consectetur ulla pretium.</p>
                        </div>

                        <div className="apple">
                            <div className="apple_text">
                                <p>Apple Watch Series 8</p>
                                <p>Sale up to 60%</p>
                            </div>
                        </div>

                    </div>
                </div>
                <div className="categories_text">
                    <div className="filter-bar">
                        <div className="filter-left">
                            <p className="result-text">Showing 1–15 of 90 result</p>

                            <div className="filters">
                                {filters.map((filter, index) => (
                                    <span key={index} className="filter-tag">
                                        {filter.label}
                                        <button className="remove-btn">×</button>
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="filter-right">
                            <select className="sort-select">
                                <option>Default Sorting</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>

                            <button className="clear-btn">Clear All</button>
                        </div>
                    </div>
                    <div className="new_cards">
                        <div className="cards_new">
                            <div className="crd_new">
                                <img src={new_imgs2} alt="" />
                                <h2>{DATA[44].p}</h2>
                                <p>{DATA[45].p}</p>
                                <p>⭐⭐⭐⭐⭐{DATA[46].p}</p>
                            </div>

                            <div className="crd_new">
                                <img src={new_imgs2} alt="" />
                                <h2>{DATA[44].p}</h2>
                                <p>{DATA[45].p}</p>
                                <p>⭐⭐⭐⭐⭐{DATA[46].p}</p>
                            </div>
                            <div className="crd_new">
                                <img src={new_imgs2} alt="" />
                                <h2>{DATA[44].p}</h2>
                                <p>{DATA[45].p}</p>
                                <p>⭐⭐⭐⭐⭐{DATA[46].p}</p>
                            </div>

                        </div>
                        {/* scnd */}
                        <div className="cards_new">
                            <div className="crd_new">
                                <img src={new_imgs2} alt="" />
                                <h2>{DATA[44].p}</h2>
                                <p>{DATA[45].p}</p>
                                <p>⭐⭐⭐⭐⭐{DATA[46].p}</p>
                            </div>

                            <div className="crd_new">
                                <img src={new_imgs3} alt="" />
                                <h2>{DATA[44].p}</h2>
                                <p>{DATA[45].p}</p>
                                <p>⭐⭐⭐⭐⭐{DATA[46].p}</p>
                            </div>
                            <div className="crd_new">
                                <img src={new_imgs2} alt="" />
                                <h2>{DATA[44].p}</h2>
                                <p>{DATA[45].p}</p>
                                <p>⭐⭐⭐⭐⭐{DATA[46].p}</p>
                            </div>

                        </div>
                        {/* scnd */}
                        <div className="cards_new">
                            <div className="crd_new">
                                <img src={new_imgs3} alt="" />
                                <h2>{DATA[44].p}</h2>
                                <p>{DATA[45].p}</p>
                                <p>⭐⭐⭐⭐⭐{DATA[46].p}</p>
                            </div>

                            <div className="crd_new">
                                <img src={new_imgs2} alt="" />
                                <h2>{DATA[44].p}</h2>
                                <p>{DATA[45].p}</p>
                                <p>⭐⭐⭐⭐⭐{DATA[46].p}</p>
                            </div>
                            <div className="crd_new">
                                <img src={new_imgs2} alt="" />
                                <h2>{DATA[44].p}</h2>
                                <p>{DATA[45].p}</p>
                                <p>⭐⭐⭐⭐⭐{DATA[46].p}</p>
                            </div>

                        </div>


                    </div>
                </div>
            </div>
        </div>
    )
}

export default Categories
