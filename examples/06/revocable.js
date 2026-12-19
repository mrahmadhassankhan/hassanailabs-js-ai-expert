const session = { user: "Sara" };
const { proxy, revoke } = Proxy.revocable(session, {});

console.log(proxy.user); // works like the object
revoke();                // cut off access, for example when a plugin is unloaded

try {
  console.log(proxy.user);
} catch (error) {
  console.log(error.constructor.name + ":", error.message);
}
