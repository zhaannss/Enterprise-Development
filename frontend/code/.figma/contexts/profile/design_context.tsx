const assetPathPrefix = "./assets";
const imgThymeSprig = `${assetPathPrefix}/468300317a2b89a9.svg`;
const imgPhotoAvatar = `${assetPathPrefix}/a95c293f7cb677dc.png`;
const imgThymeSprig1 = `${assetPathPrefix}/3f08a3085934ffe1.svg`;
const imgPhotographyPeach = `${assetPathPrefix}/4c16dc89e696cedb.png`;
const imgPhotographyToast = `${assetPathPrefix}/f1f6e27245332aa8.png`;
const imgPhotographyDrink = `${assetPathPrefix}/a9755f396410e7f8.png`;

function FooterBrand({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[#3d3027] content-stretch flex gap-[8px] items-center relative rounded-[10px]"} data-node-id="4:326" data-name="Footer / Brand">
      <div className="relative shrink-0 size-[24px]" data-node-id="4:327" data-name="Thyme sprig">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgThymeSprig} />
      </div>
      <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#fffcf7] text-[20px] whitespace-nowrap" data-node-id="4:330">{`Hearth & Thyme`}</p>
    </div>
  );
}

type ButtonOutlineProps = {
  className?: string;
  label?: string;
};

function ButtonOutline({ className, label = "Button" }: ButtonOutlineProps) {
  return (
    <div className={className || "bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px]"} data-node-id="4:303" data-name="Button / outline">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[13px] whitespace-nowrap" data-node-id="4:304">
        {label}
      </p>
    </div>
  );
}

type StatusRejectedProps = {
  className?: string;
  label?: string;
};

function StatusRejected({ className, label = "REJECTED" }: StatusRejectedProps) {
  return (
    <div className={className || "bg-[#f1e1dc] content-stretch flex items-center p-[8px] relative rounded-[10px]"} data-node-id="4:311" data-name="Status / REJECTED">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#842d28] text-[13px] whitespace-nowrap" data-node-id="4:312">
        {label}
      </p>
    </div>
  );
}

type StatusDraftProps = {
  className?: string;
  label?: string;
};

function StatusDraft({ className, label = "DRAFT" }: StatusDraftProps) {
  return (
    <div className={className || "bg-[#efe5d8] content-stretch flex items-center p-[8px] relative rounded-[10px]"} data-node-id="4:305" data-name="Status / DRAFT">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] whitespace-nowrap" data-node-id="4:306">
        {label}
      </p>
    </div>
  );
}

type StatusPublishedProps = {
  className?: string;
  label?: string;
};

function StatusPublished({ className, label = "PUBLISHED" }: StatusPublishedProps) {
  return (
    <div className={className || "bg-[#e5eddf] content-stretch flex items-center p-[8px] relative rounded-[10px]"} data-node-id="4:309" data-name="Status / PUBLISHED">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d5938] text-[13px] whitespace-nowrap" data-node-id="4:310">
        {label}
      </p>
    </div>
  );
}

type ButtonPrimaryProps = {
  className?: string;
  label?: string;
};

function ButtonPrimary({ className, label = "Button" }: ButtonPrimaryProps) {
  return (
    <div className={className || "bg-[#704a34] content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px]"} data-node-id="4:299" data-name="Button / primary">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#fffcf7] text-[13px] whitespace-nowrap" data-node-id="4:300">
        {label}
      </p>
    </div>
  );
}

function Avatar({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center relative rounded-[10px]"} data-node-id="4:313" data-name="Avatar">
      <div className="relative rounded-[19px] shrink-0 size-[37px]" data-node-id="4:314" data-name="Photo / avatar">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[19px] size-full" src={imgPhotoAvatar} />
      </div>
    </div>
  );
}

function NavigationBrand({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center relative rounded-[10px]"} data-node-id="4:320" data-name="Navigation / Brand">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="4:321" data-name="Brand">
        <div className="relative shrink-0 size-[28px]" data-node-id="4:322" data-name="Thyme sprig">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgThymeSprig1} />
        </div>
        <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[22px] whitespace-nowrap" data-node-id="4:325">{`Hearth & Thyme`}</p>
      </div>
    </div>
  );
}

export default function Profile1440() {
  return (
    <div className="bg-[#f8f3eb] content-stretch flex flex-col items-start relative size-full" data-node-id="5:2925" data-name="Profile / 1440">
      <div className="bg-[#fffcf7] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2926" data-name="Header">
        <div className="border-[#e5d8c8] border-b border-solid content-stretch flex flex-col items-start overflow-clip px-[96px] py-[17px] relative shrink-0 w-full" data-node-id="5:2927" data-name="Site navigation">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2928" data-name="Navigation bar">
            <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2929" data-name="→Signed-in home">
              <NavigationBrand className="content-stretch flex items-center relative rounded-[10px] shrink-0" />
            </button>
            <div className="content-stretch cursor-pointer flex gap-[31px] items-center overflow-clip relative shrink-0" data-node-id="5:2931" data-name="Primary links">
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2932" data-name="→Signed-in home">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2933">
                  Home
                </p>
              </button>
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2934" data-name="→Explore">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2935">
                  Explore
                </p>
              </a>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2936" data-name="→Saved">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2937">
                  Saved
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2938" data-name="→Create">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2939">
                  Create
                </p>
              </button>
              <button className="border-[#c58b5b] border-b-2 border-solid content-stretch flex items-center overflow-clip pb-[4px] relative shrink-0" data-node-id="5:2940" data-name="→Profile">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left whitespace-nowrap" data-node-id="5:2941">
                  Profile
                </p>
              </button>
            </div>
            <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2942" data-name="Account controls">
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="5:2943" data-name="→@Account">
                <Avatar className="content-stretch flex items-center relative rounded-[10px] shrink-0" />
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[16px] whitespace-nowrap" data-node-id="5:2945">
                  ⌄
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[26px] items-start min-h-[710px] overflow-clip pb-[48px] pt-[36px] px-[96px] relative shrink-0 w-full" data-node-id="5:2946" data-name="Main">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2947" data-name="Page introduction">
          <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full" data-node-id="5:2948">
            YOUR ACCOUNT
          </p>
          <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[52px] w-full" data-node-id="5:2949">
            My profile
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[15px] w-full" data-node-id="5:2950">
            Manage your recipes and keep track of what’s in review.
          </p>
        </div>
        <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col items-start overflow-clip p-[22px] relative rounded-[14px] shrink-0 w-full" data-node-id="5:2951" data-name="Member information">
          <div className="content-stretch flex gap-[13px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2952" data-name="Member identity">
            <div className="relative rounded-[32px] shrink-0 size-[64px]" data-node-id="5:2953" data-name="Photography / avatar">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[32px] size-full" src={imgPhotoAvatar} />
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-w-px overflow-clip relative" data-node-id="5:2954" data-name="Account details">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[#3d3027] text-[23px] w-[min-content]" data-node-id="5:2955">
                elise@example.com
              </p>
              <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2956" data-name="JUNIOR">
                <StatusDraft className="bg-[#efe5d8] content-stretch flex items-center p-[8px] relative rounded-[10px] shrink-0" label="JUNIOR" />
              </div>
            </div>
            <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2958" data-name="→@Profile edit">
              <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Edit Profile" />
            </div>
          </div>
        </div>
        <div className="content-start cursor-pointer flex flex-wrap gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2960" data-name="Profile sections">
          <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2961" data-name="→Profile">
            <ButtonPrimary className="bg-[#704a34] content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="My Recipes" />
          </button>
          <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2963" data-name="→Saved">
            <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Saved Recipes" />
          </button>
          <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2965" data-name="→Pending profile">
            <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Pending Recipes" />
          </button>
          <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2967" data-name="→@Profile published">
            <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Published Recipes" />
          </button>
        </div>
        <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[22px] relative rounded-[14px] shrink-0 w-full" data-node-id="5:2969" data-name="Recipe status list">
          <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[29px] w-full" data-node-id="5:2970">
            My recipes
          </p>
          <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2978" data-name="Divider" />
          <div className="content-stretch flex gap-[13px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2979" data-name="Grilled Peach Panzanella status">
            <div className="h-[63px] relative rounded-[7px] shrink-0 w-[79px]" data-node-id="5:2980" data-name="Photography / peach">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7px] size-full" src={imgPhotographyPeach} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="5:2981" data-name="Recipe title and date">
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#3d3027] text-[15px] w-full" data-node-id="5:2982">
                Grilled Peach Panzanella
              </p>
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6d584b] text-[11px] w-full" data-node-id="5:2983">
                09 Dec 2026
              </p>
            </div>
            <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2984" data-name="PUBLISHED">
              <StatusPublished className="bg-[#e5eddf] content-stretch flex items-center p-[8px] relative rounded-[10px] shrink-0" />
            </div>
          </div>
          <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2986" data-name="Divider" />
          <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2994" data-name="Divider" />
          <div className="content-stretch flex gap-[13px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2995" data-name="Fig & Ricotta Toast status">
            <div className="h-[63px] relative rounded-[7px] shrink-0 w-[79px]" data-node-id="5:2996" data-name="Photography / toast">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7px] size-full" src={imgPhotographyToast} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="5:2997" data-name="Recipe title and date">
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#3d3027] text-[15px] w-full" data-node-id="5:2998">{`Fig & Ricotta Toast`}</p>
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6d584b] text-[11px] w-full" data-node-id="5:2999">
                08 Dec 2026
              </p>
            </div>
            <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:3000" data-name="DRAFT">
              <StatusDraft className="bg-[#efe5d8] content-stretch flex items-center p-[8px] relative rounded-[10px] shrink-0" />
            </div>
          </div>
          <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:3002" data-name="Divider" />
          <div className="content-stretch flex gap-[13px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:3003" data-name="Blood Orange Spritz status">
            <div className="h-[63px] relative rounded-[7px] shrink-0 w-[79px]" data-node-id="5:3004" data-name="Photography / drink">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7px] size-full" src={imgPhotographyDrink} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="5:3005" data-name="Recipe title and date">
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#3d3027] text-[15px] w-full" data-node-id="5:3006">
                Blood Orange Spritz
              </p>
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6d584b] text-[11px] w-full" data-node-id="5:3007">
                07 Dec 2026
              </p>
            </div>
            <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:3008" data-name="REJECTED">
              <StatusRejected className="bg-[#f1e1dc] content-stretch flex items-center p-[8px] relative rounded-[10px] shrink-0" />
            </div>
          </div>
        </div>
        <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[22px] relative rounded-[14px] shrink-0 w-full" data-node-id="5:3010" data-name="Account settings">
          <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] min-w-full relative shrink-0 text-[#3d3027] text-[25px] w-[min-content]" data-node-id="5:3011">
            Account settings
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[#6d584b] text-[13px] w-[min-content]" data-node-id="5:3012">
            Signed in as elise@example.com. Profile editing is proposed; your email and role are shown here.
          </p>
          <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:3013" data-name="→@Logout">
            <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Log out" />
          </a>
        </div>
      </div>
      <div className="bg-[#3d3027] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:3015" data-name="Footer">
        <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[96px] py-[31px] relative shrink-0 w-full" data-node-id="5:3016" data-name="Site footer">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:3017" data-name="Footer navigation">
            <FooterBrand className="bg-[#3d3027] content-stretch flex gap-[8px] items-center relative rounded-[10px] shrink-0" />
            <div className="content-stretch cursor-pointer flex gap-[20px] items-center overflow-clip relative shrink-0" data-node-id="5:3019" data-name="Explore more">
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:3020" data-name="→Explore">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:3021">
                  Explore
                </p>
              </a>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:3022" data-name="→Saved">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:3023">
                  Saved
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:3024" data-name="→Create">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:3025">
                  Create
                </p>
              </button>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 text-[#e0cbba] text-[11px] w-full" data-node-id="5:3026" data-name="Footer details">
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 whitespace-nowrap" data-node-id="5:3027">{`© 2026 Hearth & Thyme`}</p>
            <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 whitespace-pre" data-node-id="5:3028">{`◎   Pinterest   ·   Instagram`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}