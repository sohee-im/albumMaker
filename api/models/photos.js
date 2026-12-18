module.exports = (sequelize, DataTypes) => {
    const UserModel = sequelize.define("Photo", {
        Photo_ID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        }, 
        Album_ID: {
            type: DataTypes.INTEGER,
            references: {
                model: "users.js",
                key: "User_ID"
            }
        }, 
        Source_Link: {
            type: DataTypes.STRING,
            allowNull: false
        }, 
        Caption: {
            type: DataTypes.STRING,
            allowNull: false
        },
        Likes: {
            type: DataTypes.INTEGER,
            allowNull: false
        }, 
        Comments: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {tableName: 'Albums', timestamps: true});
    return UserModel;
}