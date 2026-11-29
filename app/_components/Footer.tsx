export default function Footer() {
  return (
    <footer className="border-t-4 border-teal-500 bg-teal-950 px-4 py-6 text-center text-white">
      <small className="text-sm font-medium">
        &copy; {new Date().getFullYear()} KabutoEbi. All Rights Reserved.
      </small>
    </footer>
  );
}
