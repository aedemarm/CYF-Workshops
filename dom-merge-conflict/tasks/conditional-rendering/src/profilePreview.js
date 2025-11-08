export function ProfilePreview(profile, options = {}) {
  const { available = true } = options;

  const preview = document.createElement("aside");

  if (!available) {
    const notice = document.createElement("p");
    notice.textContent = "Profile preview unavailable";
    preview.appendChild(notice);
    return preview;
  }

  //Normal picture
  const picture = document.createElement("img");
  picture.src = profile.pictureSrc;
  picture.alt = "";
  picture.dataset.testid = "profilePicture";

  const name = document.createElement("p");
  name.textContent = profile.name;
  name.dataset.testid = "profileName";

  const bio = document.createElement("p");
  bio.textContent = profile.bio;
  bio.dataset.testid = "profileBio";

  preview.appendChild(picture);
  preview.appendChild(name);
  preview.appendChild(bio);

  return preview;
}
