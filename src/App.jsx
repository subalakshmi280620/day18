import SimpleComponent from "./components/SimpleComponent";
import Dashboard from "./components/Dashboard";
import UserList from "./components/UserList";
import Mouse from "./components/Mouse";
import Button from "./components/Button";

import withLogger from "./hocs/withLogger";
import withAuth from "./hocs/withAuth";
import withLoader from "./hocs/withLoader";
import withStyle from "./hocs/withStyle";
import withConditional from "./hocs/withConditional";
import withLifecycleLogger from "./hocs/withLifecycleLogger";
import withDataFetch from "./hocs/withDataFetch";
import withMouseTracker from "./hocs/withMouseTracker";
import withErrorBoundary from "./hocs/withErrorBoundary";
import withTitle from "./hocs/withTitle";
import withClickTracker from "./hocs/withClickTracker";
import withTheme from "./hocs/withTheme";

const StyledText = withStyle(SimpleComponent);
const LoggedText = withLogger(SimpleComponent);
const ProtectedDashboard = withAuth(Dashboard);
const LoadingText = withLoader(SimpleComponent);
const ConditionalText = withConditional(SimpleComponent);
const LifecycleText = withLifecycleLogger(SimpleComponent);
const Users = withDataFetch("https://jsonplaceholder.typicode.com/users")(UserList);
const MouseTracker = withMouseTracker(Mouse);
const SafeText = withErrorBoundary(SimpleComponent);
const TitledText = withTitle("HOC Page")(SimpleComponent);
const ClickButton = withClickTracker(Button);
const ThemedText = withTheme(SimpleComponent);

function App() {
  return (
    <div>
      <StyledText text="Styled HOC" />
      <LoggedText text="Logger HOC" />
      <ProtectedDashboard isAuthenticated={true} />
      <LoadingText isLoading={false} text="Loaded Data" />
      <ConditionalText show={true} text="Visible Text" />
      <LifecycleText text="Lifecycle Logger" />
      <Users />
      <MouseTracker />
      <SafeText text="Error Boundary" />
      <TitledText text="Title Updated" />
      <ClickButton />
      <ThemedText theme="dark" text="Dark Theme" />
    </div>
  );
}

export default App;
