import { useEffect, useState } from "react";
import { getProducts, addProduct, deleteProduct } from "@/services/api";
import { updateProduct } from "@/services/api";
import {  
  
  Table, TableBody, TableCell,
  TableHead, TableHeader, TableRow
} from "@workspace/ui/components/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/dialog";
import { Button } from "@/components/button";
import { Input } from "@/components/input";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const [open, setOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const fetchData = async () => {
    const data = await getProducts();
    setProducts([...data]);
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ADD */
  const handleAdd = async () => {
    if (!name || !price) return;

    await addProduct({ name, price });

    setName("");
    setPrice("");

    await fetchData();
  };

  /* DELETE */
  
const handleDelete = async (id) => {
  if (!id) return;

  await deleteProduct(id);

  await fetchData(); // ✅
};

  /* EDIT OPEN */
  const handleEdit = (product) => {
    setEditProduct(product);
    setOpen(true);
  };

  /* UPDATE */
 const handleUpdate = async () => {
  if (!editProduct?.name || !editProduct?.price) return;

  console.log("Updating:", editProduct);
await updateProduct(editProduct.id ?? editProduct._id, editProduct);

  setOpen(false);
  await fetchData();
};

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Product List</h2>

      {/* ADD */}
      <div className="flex gap-2 mb-4">
        <Input
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <Button onClick={handleAdd}>Add</Button>
      </div>

      {/* TABLE */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.name}</TableCell>
              <TableCell>{p.price}</TableCell>
              <TableCell className="flex gap-2">
                <Button onClick={() => handleEdit(p)}>Edit</Button>

                <Button
                  variant="destructive"
                  onClick={() => handleDelete(p.id ?? p._id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* EDIT DIALOG */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-3">
            <Input
              value={editProduct?.name || ""}
              onChange={(e) =>
                setEditProduct({
                  ...editProduct,
                  name: e.target.value,
                })
              }
            />

            <Input
              value={editProduct?.price || ""}
              onChange={(e) =>
                setEditProduct({
                  ...editProduct,
                  price: e.target.value,
                })
              }
            />

            <Button onClick={handleUpdate}>Update</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}