const axios = require("axios");
const { errorCodes } = require("fastify");
const { getGithubUser } = require("./github.service.js");

function getAuthenticatedRepos(token) {
  if (!token) {
    return Promise.resolve({
      error: true,
      errorCodes: 401,
      message: "token empty",
    });
  }

  return axios
    .get("https://api.github.com/user/repos", {
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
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

async function getAllMyLanguage(token) {
  const responseRepo = await getAuthenticatedRepos(token);

  if (responseRepo.error === true) {
    return responseRepo;
  }

  const repos = responseRepo.message;
  if (!repos || !Array.isArray(repos) || repos.length === 0) {
    return {
      error: false,
      message: {},
    };
  }

  const languagePromises = repos.map((repo) => {
    const owner = repo.owner.login;
    const repoName = repo.name;

    return axios
      .get(`https://api.github.com/repos/${owner}/${repoName}/languages`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2026-03-10",
        },
      })
      .then((res) => res.data)
      .catch((err) => {
        return {};
      });
  });

  const languagesResult = await Promise.all(languagePromises);

  const akumulasiBahasaBytes = {};
  let totalBytesSemuaRepo = 0;

  languagesResult.forEach((langData) => {
    for (const [bahasa, bytes] of Object.entries(langData)) {
      if (akumulasiBahasaBytes[bahasa]) {
        akumulasiBahasaBytes[bahasa] += bytes;
      } else {
        akumulasiBahasaBytes[bahasa] = bytes;
      }
      totalBytesSemuaRepo += bytes;
    }
  });

  if (totalBytesSemuaRepo === 0) {
    return {
      error: false,
      message: {},
    };
  }

  const totalPersentaseGlobal = {};

  const bahasaDiurutkan = Object.entries(akumulasiBahasaBytes).sort(
    (a, b) => b[1] - a[1],
  );

  for (const [bahasa, bytes] of bahasaDiurutkan) {
    const persen = (bytes / totalBytesSemuaRepo) * 100;
    totalPersentaseGlobal[bahasa] = `${persen.toFixed(2)}%`;
  }

  console.log("\n====== HASIL PERSENTASE BAHASA DARI SEMUA REPO ======");
  console.log(totalPersentaseGlobal);

  return {
    error: false,
    message: totalPersentaseGlobal,
  };
}

module.exports = { getAuthenticatedRepos, getAllMyLanguage };
