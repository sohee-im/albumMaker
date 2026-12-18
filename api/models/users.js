module.exports = (sequelize, DataTypes) => {
    const UserModel = sequelize.define("User", {
        User_ID: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        }, 
        Email: {
            type: DataTypes.STRING,
            allowNull: false
        }, 
        Password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        Name: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {tableName: 'Users', timestamps: false});
    return UserModel;
}