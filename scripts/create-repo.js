// 用 git credential 管理器中的令牌调用 GitHub API 创建仓库
const { execSync } = require("child_process");
const https = require("https");

const cred = execSync('printf "protocol=https\\nhost=github.com\\n\\n" | git credential fill', {
  encoding: "utf8",
  shell: "bash",
});
const token = cred.match(/password=(.*)/)[1].trim();
const username = cred.match(/username=(.*)/)[1].trim();

function api(method, path, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = https.request(
      {
        hostname: "api.github.com",
        path,
        method,
        headers: {
          Authorization: `token ${token}`,
          "User-Agent": username,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
          "Content-Length": data ? Buffer.byteLength(data) : 0,
        },
      },
      (res) => {
        let buf = "";
        res.on("data", (c) => (buf += c));
        res.on("end", () => resolve({ status: res.statusCode, body: buf }));
      }
    );
    req.on("error", reject);
    if (data) req.write(data);
    req.end();
  });
}

(async () => {
  const name = process.argv[2] || "vibe-knowledge-film";
  const desc = process.argv[3] || "Remotion-generated campus film: Jiangyin Junior High School";
  // 检查是否已存在
  const check = await api("GET", `/repos/${username}/${name}`);
  if (check.status === 200) {
    console.log("REPO_EXISTS", `https://github.com/${username}/${name}`);
    return;
  }
  const r = await api("POST", "/user/repos", {
    name,
    description: desc,
    private: false,
    auto_init: false,
  });
  if (r.status === 201) {
    console.log("REPO_CREATED", `https://github.com/${username}/${name}`);
  } else {
    console.log("ERROR", r.status, r.body.slice(0, 300));
  }
})();
