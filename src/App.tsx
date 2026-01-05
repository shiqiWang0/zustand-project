import useCounterStore from "./stores/counterStore";
import "./App.css";
import useImmerCounterStore from "./stores/immerStore";

function App() {
  const { count, name, increment, decrement, reset, updateName } =
    useCounterStore();

  const { values, normalInc, immerInc, immerSetText, normalSetText } =
    useImmerCounterStore();

  return (
    <>
      <div className="app">
        <header className="header">
          <h1>🐻 Zustand 学习示例</h1>
          <p>一个简单、干净的状态管理 demo</p>
        </header>

        <main className="main">
          <section className="card">
            <h2>计数器</h2>
            <div className="counter-display">
              <span className="count">{count}</span>
            </div>
            <div className="button-group">
              <button onClick={decrement} className="btn btn-secondary">
                -
              </button>
              <button onClick={reset} className="btn">
                重置
              </button>
              <button onClick={increment} className="btn btn-primary">
                +
              </button>
            </div>
          </section>

          <section className="card">
            <h2>用户信息</h2>
            <p>
              当前用户: <strong>{name}</strong>
            </p>
            <div className="input-group">
              <input
                type="text"
                placeholder="输入新用户名"
                onChange={(e) => updateName(e.target.value)}
                className="input"
              />
            </div>
          </section>

          <section className="card">
            <h2>状态信息</h2>
            <div className="info">
              <p>计数状态: {count}</p>
              <p>用户名: {name}</p>
              <p>状态已持久化在内存中，可在组件间共享</p>
            </div>
          </section>
        </main>

        <footer className="footer">
          <p>尝试打开多个组件标签，观察状态的同步变化</p>
          <p>打开开发者工具查看状态变化</p>
        </footer>
      </div>
      <hr />
      <div className="app">
        <header className="header">
          <h1>🐻 Zustand + immer</h1>
          <p>一个简单、干净的状态管理 demo</p>
        </header>

        <main className="main">
          <section className="card">
            <h2>计数器</h2>
            <div className="counter-display">
              <span className="count">{values.deep.nested.obj.count}</span>
            </div>
            <div className="button-group">
              <button onClick={normalInc} className="btn btn-primary">
                normal +
              </button>
              <button onClick={immerInc} className="btn btn-primary">
                immer +
              </button>
            </div>
          </section>

          <section className="card">
            <h2>用户信息</h2>
            <p>
              当前用户: <strong>{values.deep.nested.arr[0]}</strong>
            </p>
            <div className="input-group">
              normal 新增
              <input
                type="text"
                placeholder="输入新用户名"
                onChange={(e) => normalSetText(e.target.value, 0)}
                className="input"
              />
              immer 新增
              <input
                type="text"
                placeholder="输入新用户名"
                onChange={(e) => immerSetText(e.target.value, 0)}
                className="input"
              />
            </div>
          </section>

          <section className="card">
            <h2>状态信息</h2>
            <div className="info">
              <p>计数状态: {values.deep.nested.obj.count}</p>
              <p>用户名: {values.deep.nested.arr[0]}</p>
              <p>状态已持久化在内存中，可在组件间共享</p>
            </div>
          </section>
        </main>

        <footer className="footer">
          <p>尝试打开多个组件标签，观察状态的同步变化</p>
          <p>打开开发者工具查看状态变化</p>
        </footer>
      </div>
    </>
  );
}

export default App;
