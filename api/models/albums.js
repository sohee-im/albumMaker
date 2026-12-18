module.exports = (sequelize, DataTypes) => {
    const UserModel = sequelize.define("Album", {
        Album_ID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        }, 
        User_ID: {
            type: DataTypes.INTEGER,
            references: {
                model: "users.js",
                key: "User_ID"
            }
        }, 
        Album_Title: {
            type: DataTypes.STRING,
            allowNull: false
        }, 
        Description: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {tableName: 'Albums', timestamps: true});
    return UserModel;
}