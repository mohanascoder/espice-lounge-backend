import sequelize from "../config/db.js";
import User from "./User.js";
import Banner from "./Banner.js";
import Brand from "./Brand.js";

await sequelize.sync({ alter: true });

export { sequelize, User, Banner, Brand };
