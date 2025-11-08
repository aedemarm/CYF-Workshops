export function ProfilePreview(profile, options ={}) {
  const { shortForm = false } = options
  const preview = document.createElement("aside");

  const picture = document.createElement("img");
  picture.src = profile.pictureSrc;
  picture.alt = "";
  picture.dataset.testid = "profilePicture";

  const name = document.createElement("p");
  name.textContent = profile.name;
  name.dataset.testid = "profileName";

  preview.appendChild(picture);
  preview.appendChild(name);
  
   // Only include bio if shortForm is false
  if (!shortForm) {
    const bio = document.createElement("p");
    bio.textContent = profile.bio;
    bio.dataset.testid = "profileBio";
    preview.appendChild(bio);
  }

  return preview;
}
