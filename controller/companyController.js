import CompanyDetails from "../model/CompanyDetails.js"

export const getCompanyDetails = async (req, res) => {
  try {
    const companyDetails = await CompanyDetails.findOne();

    if (!companyDetails) {
      return res.status(404).json({ msg: 'Company details not found' });
    }

    return res.status(200).json({ data: companyDetails });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: 'Server error while fetching company details' });
  }
};

export const updateCompanyDetails = async (req, res) => {
  try {
    const data = req.body;

    if (!data) return res.status(400).json({ msg: "Invalid data" });

    const { companyName, phone, email, address } = data;

    const updated = await CompanyDetails.findOneAndUpdate(
      {},
      { companyName, phone, email, address },
      { upsert: true, new: true, runValidators: true }
    );

    return res.status(201).json({ msg: "Data updated successfully", data: updated });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: 'Server error while updating company details' });
  }
};
