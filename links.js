// Add YouTube video ids here. Long videos: the part after watch?v= . Save, and the site updates.
const LONG = {
  "Portfolio Website": "DqtZxx20bz4",
  "Login & Sign Up Page": "pmJHZ-BNmJo",
  "10 Adorable CSS Buttons": "x15ZqHbFSn0",
  "5 Useful Tools": "r6XBtVZ7HHo",
  "5 Cute Gift Cards": "8KK60sGcZZU",
  "5 Cute Mini Games": "1pK7JTzf3ac",
  "Cute Bakery Website": "ZGqwZ8S8URI",
  "Love Letter That Types Itself": "o4jWMMvYEGg",
  "Cute Photo Booth": "e294HSlBvq8",
  "Piano Ball Game": "flz1mPX1MgM",
  "Python Art": "iekuZilc8SA"
};
SITE.groups.forEach(g => {
  const id = LONG[g.title];
  if (!id) return;
  g.video = "https://youtube.com/watch?v=" + id;
  if (g.items.length === 1) g.items[0].video = g.video;
});
