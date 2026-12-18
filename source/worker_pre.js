// 1スレッド版（Cloudflare Workers 用。kwatanabe0325 の追加）の前置き。
// 出力は配列にためておき、Module.usi(コマンド) で「そのコマンドの間に出た行」を返す。
// "go" はその場で探索して、bestmove を出してから戻る（スレッドがないため）。
(function () {
  var out = [];
  Module["print"] = function (line) {
    out.push(line);
  };
  Module["printErr"] = function (line) {
    out.push("info string stderr " + line);
  };
  Module["usi"] = function (command) {
    out = [];
    var later = Module["ccall"]("usi_command", "number", ["string"], [command]);
    var lines = out;
    out = [];
    if (later) throw new Error("engine not ready: " + command);
    return lines;
  };
})();
