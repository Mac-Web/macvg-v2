"use client";

import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import { ProfileData, saveProfile } from "@/app/profile/actions";
import Modal from "../ui/modal";
import Input from "../ui/input";
import Button from "../ui/button";
import Textarea from "../ui/textarea";
import Checkbox from "../ui/checkbox";

const labelStyles =
  "flex flex-col gap-y-1 text-sm text-zinc-700 dark:text-zinc-300";
const inputStyles =
  "bg-zinc-200 dark:bg-zinc-900 text-lg! px-4! py-2! text-zinc-700 dark:text-zinc-300";

interface ProfileProps {
  existing?: ProfileData;
  close: () => void;
}

function Profile({ existing, close }: ProfileProps) {
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState<boolean>(false);
  const [data, setData] = useState<ProfileData>(
    existing || {
      id: "",
      username: "",
      pronouns: "",
      userId: "",
      about: "",
      location: "",
      banner: "",
      avatar: "",
      website: "",
      socials: [],
      favorites: true,
      achievements: true,
      comments: true,
      commenting: true,
      email: true,
      streak: 0,
      last: "",
    },
  );

  async function handleSave() {
    setSaving(true);
    setError(null);
    const res = await saveProfile(data);
    setSaving(false);
    if (!res?.failed) {
      close();
    } else {
      setError("That username is already taken, please try another one.");
    }
  }

  return (
    <Modal close={close}>
      <h2 className="text-black dark:text-white text-2xl text-center font-bold">
        Edit profile
      </h2>
      <p className="text-center text-zinc-700 dark:text-zinc-300">
        Customize your public profile on MacVG here! All fields are optional.
      </p>
      <div className="flex flex-col gap-y-3">
        <label className={labelStyles}>
          Username
          <Input
            styles={inputStyles}
            placeholder="Username"
            value={data.username || ""}
            onchange={(username: string) => setData({ ...data, username })}
          />
        </label>
        <label className={labelStyles}>
          About
          <Textarea
            placeholder="About me..."
            value={data.about || ""}
            setValue={(about) => setData({ ...data, about })}
            styles="bg-zinc-200! dark:bg-zinc-900!"
          />
        </label>
        <label className={labelStyles}>
          Pronouns
          <Input
            styles={inputStyles}
            placeholder="???"
            value={data.pronouns || ""}
            onchange={(pronouns: string) => setData({ ...data, pronouns })}
          />
        </label>
        <label className={labelStyles}>
          Location
          <Input
            styles={inputStyles}
            placeholder="Earth"
            value={data.location || ""}
            onchange={(location: string) => setData({ ...data, location })}
          />
        </label>
        <label className={labelStyles}>
          Website
          <Input
            styles={inputStyles}
            placeholder="google.com"
            value={data.website || ""}
            onchange={(website: string) => setData({ ...data, website })}
          />
        </label>
        <div className={labelStyles}>
          Socials
          <div className="rounded border-2 border-zinc-700 flex flex-col gap-y-3 p-4 items-center">
            {data.socials.length > 0 ? (
              data.socials.map((s, i) => (
                <label className={labelStyles + " w-full"} key={i}>
                  <div className="flex justify-between items-center">
                    <span>Link #{i + 1}</span>
                    <FaTrash
                      title="Delete this link"
                      className="text-red-500 cursor-pointer"
                      onClick={() =>
                        setData({
                          ...data,
                          socials: [
                            ...data.socials.slice(0, i),
                            ...data.socials.slice(i + 1),
                          ],
                        })
                      }
                    />
                  </div>
                  <Input
                    styles={inputStyles}
                    placeholder="instagram.com/macvg"
                    value={s}
                    onchange={(v: string) =>
                      setData({
                        ...data,
                        socials: data.socials.map((k, j) => (j === i ? v : k)),
                      })
                    }
                  />
                </label>
              ))
            ) : (
              <span className="text-center py-3">
                No social links found. Connect one by clicking on the button
                below!
              </span>
            )}
            <Button
              text="Add link"
              click={() => setData({ ...data, socials: [...data.socials, ""] })}
            />
          </div>
        </div>
        <Checkbox
          text="Show favorites"
          checked={data.favorites || false}
          setChecked={(favorites) => setData({ ...data, favorites })}
        />
        <Checkbox
          text="Show achievements"
          checked={data.achievements || false}
          setChecked={(achievements) => setData({ ...data, achievements })}
        />
        <Checkbox
          text="Show comments"
          checked={data.comments || false}
          setChecked={(comments) => setData({ ...data, comments })}
        />
        <Checkbox
          text="Show email"
          checked={data.email || false}
          setChecked={(email) => setData({ ...data, email })}
        />
        <Checkbox
          text="Allow commenting"
          checked={data.commenting || false}
          setChecked={(commenting) => setData({ ...data, commenting })}
        />
      </div>
      {error && <div className="text-sm text-red-500">{error}</div>}
      <div className="flex gap-x-3">
        <Button
          text={saving ? "Saving..." : "Save"}
          click={handleSave}
          primary
        />
        <Button text="Cancel" click={close} />
      </div>
    </Modal>
  );
}

export default Profile;
