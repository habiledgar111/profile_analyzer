const axios = require("axios");

function getGithubUser(token) {
  if (!token) {
    return Promise.resolve({
      error: true,
      errorCodes: 401,
      message: "token empty",
    });
  }

  return axios
    .get("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2026-03-10",
      },
    })
    .then(function (response) {
      return {
        error: false,
        message: response.data,
      };
    })
    .catch(function (error) {
      console.error(error);
      return {
        error: true,
        errorCodes: error.response ? error.response.status : 500,
        message: error.message || error,
      };
    });
}

module.exports = {
  getGithubUser,
};
