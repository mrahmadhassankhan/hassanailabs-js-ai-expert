function openFile(name) {
  console.log("open", name);
  return { name, [Symbol.dispose]() { console.log("close", name); } };
}

// What `using` does for you, written by hand, so it runs on any Node:
{
  const file = openFile("notes.txt");
  try {
    console.log("read", file.name);
  } finally {
    file[Symbol.dispose]();
  }
}
