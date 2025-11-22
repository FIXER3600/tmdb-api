export default {
  development: {
    client: "mysql2",
    connection: {
      host: "127.0.0.1",
      user: "root",
      password: "123456",
      database: "tmdb_app"
    },
    migrations: {
      directory: "./migrations"
    }
  }
};
