const assetPathPrefix = "./assets";
const imgThymeSprig = `${assetPathPrefix}/3f08a3085934ffe1.svg`;
const imgPhotographyAuth = `${assetPathPrefix}/8efcb57ae6f44a69.png`;
const imgShowOrHidePassword = `${assetPathPrefix}/4ae5c4f824ad6068.svg`;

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

function NavigationBrand({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center relative rounded-[10px]"} data-node-id="4:320" data-name="Navigation / Brand">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="4:321" data-name="Brand">
        <div className="relative shrink-0 size-[28px]" data-node-id="4:322" data-name="Thyme sprig">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgThymeSprig} />
        </div>
        <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[22px] whitespace-nowrap" data-node-id="4:325">{`Hearth & Thyme`}</p>
      </div>
    </div>
  );
}

export default function Login1440() {
  return (
    <div className="bg-[#f8f3eb] content-stretch flex flex-col items-start relative size-full" data-node-id="5:3122" data-name="Login / 1440">
      <div className="bg-[#fffcf7] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:3123" data-name="Header">
        <div className="border-[#e5d8c8] border-b border-solid content-stretch flex flex-col items-start overflow-clip px-[96px] py-[17px] relative shrink-0 w-full" data-node-id="5:3124" data-name="Site navigation">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:3125" data-name="Navigation bar">
            <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:3126" data-name="→Home">
              <NavigationBrand className="content-stretch flex items-center relative rounded-[10px] shrink-0" />
            </a>
            <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:3128" data-name="Account controls">
              <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:3129" data-name="→Home">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:3130">
                  Back to home
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[48px] pt-[36px] px-[96px] relative shrink-0 w-full" data-node-id="5:3131" data-name="Main">
        <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip relative rounded-[19px] shrink-0 w-full" data-node-id="5:3132" data-name="Authentication split">
          <div className="bg-[#efe5d8] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[598px]" data-node-id="5:3133" data-name="Editorial welcome">
            <div className="h-[704px] relative shrink-0 w-full" data-node-id="5:3134" data-name="Photography / auth">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyAuth} />
            </div>
            <div className="[word-break:break-word] absolute bg-[#f8f3eb] content-stretch flex flex-col gap-[5px] items-start left-[18px] overflow-clip p-[15px] rounded-[8px] top-[602px]" data-node-id="5:3135" data-name="Photography caption">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-[min-content]" data-node-id="5:3136">
                A PLACE AT THE TABLE
              </p>
              <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[19px] whitespace-nowrap" data-node-id="5:3137">
                Good food brings us together.
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[17px] items-start min-w-px overflow-clip p-[60px] relative" data-node-id="5:3138" data-name="Account form">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:3139" data-name="Welcome">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full" data-node-id="5:3140">
                THE COMMUNITY COOKBOOK
              </p>
              <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[53px] w-full" data-node-id="5:3141">
                Welcome back.
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[14px] w-full" data-node-id="5:3142">
                Sign in to return to your community cookbook.
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:3143" data-name="Email address field">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:3144">
                Email address
              </p>
              <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:3145" data-name="Input · Email address">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#6d584b] text-[13px]" data-node-id="5:3146">
                  you@example.com
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:3147" data-name="Password field">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:3148">
                Password
              </p>
              <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex gap-[8px] items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:3149" data-name="Input · Password">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:3150">
                  ••••••••
                </p>
                <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:3151" data-name="→@Password Password">
                  <div className="relative shrink-0 size-[18px]" data-node-id="5:3152" data-name="Show or hide password">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShowOrHidePassword} />
                  </div>
                </button>
              </div>
            </div>
            <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0 w-full" data-node-id="5:3155" data-name="→@Login sample">
              <div className="bg-[#704a34] content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[16px] py-[12px] relative rounded-[10px]" data-node-id="5:3156" data-name="Button / primary">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#fffcf7] text-[13px] text-left whitespace-nowrap" data-node-id="I5:3156;4:300">
                  Log in →
                </p>
              </div>
            </a>
            <div className="content-start flex flex-wrap gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:3157" data-name="Switch authentication">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] whitespace-nowrap" data-node-id="5:3158">
                New here?
              </p>
              <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:3159" data-name="→Register">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left whitespace-nowrap" data-node-id="5:3160">
                  Create an account
                </p>
              </a>
            </div>
            <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:3161" data-name="Divider" />
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-[min-content]" data-node-id="5:3162">
              PROTOTYPE ACCESS
            </p>
            <div className="content-start cursor-pointer flex flex-wrap gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:3163" data-name="Role scenarios">
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:3164" data-name="→@Login junior">
                <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Try JUNIOR" />
              </a>
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:3166" data-name="→@Login senior">
                <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Try SENIOR" />
              </a>
            </div>
            <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:3168" data-name="→Login error">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left whitespace-nowrap" data-node-id="5:3169">
                View sign-in error
              </p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}